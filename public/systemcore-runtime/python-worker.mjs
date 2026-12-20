import {loadPyodide} from './pyodide-314.0.8/pyodide.mjs';

let runtime;
let consoleSession;
let remaining = 0;
let truncated = false;

function output(channel, value) {
  if (truncated || remaining <= 0) return;
  const text = String(value);
  const chunk = text.slice(0, remaining);
  remaining -= chunk.length + 1;
  postMessage({type: 'output', channel, text: chunk});
  if (chunk.length !== text.length || remaining <= 0) {
    truncated = true;
    postMessage({type: 'output', channel: 'stderr', text: '[Output limit reached]'});
  }
}

async function initialize(files) {
  runtime = await loadPyodide({
    indexURL: new URL('./pyodide-314.0.8/', import.meta.url).href,
    stdout: text => output('stdout', text),
    stderr: text => output('stderr', text),
    stdin: () => null,
  });
  runtime.FS.mkdir('/lab');
  for (const [name, text] of Object.entries(files)) {
    if (!/^[\w.-]+$/.test(name) || name === '.' || name === '..' || typeof text !== 'string') continue;
    runtime.FS.writeFile('/lab/' + name, text + '\n', {encoding: 'utf8'});
  }
  runtime.FS.chdir('/lab');
  consoleSession = runtime.runPython("from code import InteractiveConsole\nInteractiveConsole(filename='<lab>')");
}

self.addEventListener('message', async ({data}) => {
  try {
    if (data?.type === 'init' && !runtime) {
      await initialize(data.files);
      postMessage({type: 'ready', version: runtime.version});
    } else if (data?.type === 'line' && consoleSession) {
      if (typeof data.line !== 'string' || data.line.length > 4096 || /[\r\n]/.test(data.line)) return;
      remaining = 12000;
      truncated = false;
      const more = Boolean(consoleSession.push(data.line));
      postMessage({type: 'done', more});
    } else if (data?.type === 'discard' && consoleSession) {
      consoleSession.resetbuffer();
    }
  } catch (error) {
    if (!consoleSession) postMessage({type: 'failed'});
    else {
      consoleSession.resetbuffer();
      output('stderr', String(error));
      postMessage({type: 'done', more: false});
    }
  }
});
