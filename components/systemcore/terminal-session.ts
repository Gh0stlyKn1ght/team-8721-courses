import type {Terminal} from '@xterm/xterm';
import {practiceCommand, profiles, type TerminalProfile} from './terminal-model';

type Mode = 'shell' | 'starting' | 'python' | 'running';
const clean = (value: string) => value.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g, '');

export function connectPracticeTerminal(terminal: Terminal, profile: TerminalProfile, showStatus: (status: string) => void) {
  let worker: Worker | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let mode: Mode = 'shell';
  let editing = '';
  let more = false;
  let lastExit = 0;
  let history: Array<{line: string; python: boolean}> = [];
  let historyIndex = 0;

  function prompt() { return mode === 'python' ? (more ? '... ' : '>>> ') : 'lab$ '; }
  function writePrompt() { terminal.write(prompt()); }
  function closeWorker() {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
  }
  function shell() {
    closeWorker();
    mode = 'shell';
    more = false;
    showStatus('Practice shell ready.');
    writePrompt();
  }
  function reset() {
    closeWorker();
    mode = 'shell';
    lastExit = 0;
    editing = '';
    history = [];
    historyIndex = 0;
    terminal.reset();
    terminal.writeln('SystemCore practice terminal. Type help to list practice commands.');
    shell();
  }
  function startPython() {
    mode = 'starting';
    showStatus('Loading Python in this browser…');
    terminal.writeln('Loading Python…');
    const current = new Worker('/systemcore-runtime/python-worker.mjs', {type: 'module'});
    worker = current;
    const fail = () => {
      if (worker !== current) return;
      lastExit = 1;
      terminal.writeln('Python could not start. Check the page connection and type python to retry.');
      shell();
    };
    current.onerror = (event) => { event.preventDefault(); fail(); };
    timer = setTimeout(fail, 45000);
    current.onmessage = ({data}) => {
      if (worker !== current) return;
      if (data.type === 'failed') fail();
      if (data.type === 'ready') {
        clearTimeout(timer);
        mode = 'python';
        more = false;
        terminal.writeln('Python console ready. Use exit() to return to the practice shell.');
        showStatus('Python ready. The Python prompt is three greater-than signs.');
        writePrompt();
      }
      if (data.type === 'output' && mode === 'running' && typeof data.text === 'string') terminal.writeln(clean(data.text));
      if (data.type === 'done' && mode === 'running') {
        clearTimeout(timer);
        mode = 'python';
        more = Boolean(data.more);
        showStatus(more ? 'Python needs another line. Submit a blank line to finish a block.' : 'Python ready.');
        writePrompt();
      }
    };
    current.postMessage({type: 'init', files: profiles[profile].files});
  }
  function cancel() {
    const interrupted = mode === 'running' || mode === 'starting';
    terminal.writeln('^C');
    editing = '';
    if (interrupted) {
      terminal.writeln('Python stopped. Type python to start a fresh console.');
      lastExit = 130;
      shell();
    } else {
      if (more) worker?.postMessage({type: 'discard'});
      more = false;
      writePrompt();
    }
  }
  function replaceInput(value: string) {
    if (editing.length) {
      // Return to the first visual row when the current input line wrapped.
      const rows = Math.floor((prompt().length + editing.length) / terminal.cols);
      terminal.write('\r' + (rows ? '\x1b[' + rows + 'A' : '') + '\x1b[J' + prompt());
    }
    editing = value;
    terminal.write(editing);
  }

  function submit(line: string, typedHere = false) {
    if (mode === 'starting' || mode === 'running' || line.length > 4096 || /[\r\n]/.test(line)) return false;
    if (!typedHere) replaceInput(line);
    terminal.writeln('');
    editing = '';
    if (line) {
      history.push({line, python: mode === 'python'});
      if (history.length > 100) history.shift();
    }
    historyIndex = history.length;
    if (mode === 'python') {
      if (!more && /^(?:exit|quit)\(\)$/.test(line.trim())) { shell(); return true; }
      mode = 'running';
      showStatus('Python is running.');
      worker?.postMessage({type: 'line', line});
      timer = setTimeout(() => {
        terminal.writeln('Python stopped after 6 seconds. Type python to start over.');
        lastExit = 124;
        shell();
      }, 6000);
    } else {
      const result = practiceCommand(line, profile, lastExit);
      if (result.kind === 'python') startPython();
      else {
        if (result.kind === 'clear') { terminal.clear(); lastExit = 0; }
        else {
          lastExit = result.exit;
          if (result.text) terminal.writeln(clean(result.text));
        }
        writePrompt();
      }
    }
    return true;
  }

  const input = terminal.onData((data) => {
    if (data === '\x03') { cancel(); return; }
    if (mode === 'running' || mode === 'starting') return;
    if (data === '\r' || data === '\n') { submit(editing, true); return; }
    if (data === '\x04' && mode === 'python' && !editing && !more) { submit('exit()'); return; }
    if (data === '\x7f' || data === '\b') {
      if (editing) replaceInput([...editing].slice(0, -1).join(''));
      return;
    }
    if (data === '\x1b[A' || data === '\x1b[B') {
      let i = historyIndex + (data.endsWith('A') ? -1 : 1);
      while (i >= 0 && i < history.length && history[i].python !== (mode === 'python')) i += data.endsWith('A') ? -1 : 1;
      if (i >= 0 && i <= history.length) {
        historyIndex = i;
        replaceInput(history[i]?.line ?? '');
      }
      return;
    }
    if (!data.startsWith('\x1b')) {
      const text = clean(data.replace(/[\r\n]+/g, ' ')).replaceAll('\t', '    ');
      const added = text.slice(0, 4096 - editing.length);
      editing += added;
      terminal.write(added);
    }
  });
  reset();
  return {submit, reset, cancel, dispose: () => { input.dispose(); closeWorker(); }};
}
