'use client';

import {useEffect, useId, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import type {Terminal} from '@xterm/xterm';
import {connectPracticeTerminal} from './terminal-session';
import type {TerminalProfile} from './terminal-model';
import '@xterm/xterm/css/xterm.css';
import styles from './practice-terminal.module.css';

export function PracticeTerminal({profile = 'basics'}: {profile?: TerminalProfile}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('Open the terminal to begin.');
  const host = useRef<HTMLDivElement>(null);
  const session = useRef<ReturnType<typeof connectPracticeTerminal>>(null);
  const title = useId();
  const label = useId();

  useEffect(() => {
    if (!open) return;
    const element = host.current;
    if (!element) return;
    let closed = false;
    let terminal: Terminal | undefined;
    let observer: ResizeObserver | undefined;
    void import('@xterm/xterm').then(({Terminal}) => {
      if (closed) return;
      terminal = new Terminal({
        convertEol: true,
        cursorBlink: false,
        screenReaderMode: true,
        scrollback: 350,
        fontFamily: 'Consolas, monospace',
        fontSize: 14,
        rows: 12,
        cols: 36,
        theme: {background: '#131517', foreground: '#f2f2ed', cursor: '#ffc488', selectionBackground: '#59534a'},
      });
      terminal.open(element);
      terminal.textarea?.setAttribute('aria-label', 'Interactive terminal');
      terminal.attachCustomKeyEventHandler(event => event.key !== 'Tab');
      const resize = () => {
        const cols = Math.max(24, Math.min(120, Math.floor((element.clientWidth - 18) / 8.5)));
        if (terminal && terminal.cols !== cols) terminal.resize(cols, 12);
      };
      resize();
      observer = new ResizeObserver(resize);
      observer.observe(element);
      session.current = connectPracticeTerminal(terminal, profile, setStatus);
    }).catch(() => { if (!closed) setStatus('Terminal could not load. Close it and try again.'); });
    return () => {
      closed = true;
      observer?.disconnect();
      session.current?.dispose();
      session.current = null;
      terminal?.dispose();
    };
  }, [open, profile]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem('line') as HTMLInputElement;
    if (session.current?.submit(field.value)) field.value = '';
  }

  return <section className={styles.section} aria-labelledby={title}>
    <h3 id={title}>Practice terminal</h3>
    <p>The <code>lab$</code> prompt is a practice shell with sample files. Type <code>python</code> to enter a real browser Python session. Neither prompt is connected to a robot.</p>
    {!open ? <button type="button" onClick={() => { setStatus('Opening terminal…'); setOpen(true); }}>Open practice terminal</button> : <>
      <div ref={host} className={styles.screen} role="region" aria-label="Terminal output and input" />
      <form onSubmit={send} className={styles.entry}>
        <label htmlFor={label}>Terminal input</label>
        <input id={label} name="line" type="text" maxLength={4096} autoComplete="off" autoCapitalize="off" spellCheck={false} />
        <button type="submit">Send line</button>
      </form>
      <div className={styles.controls}>
        <button type="button" onClick={() => session.current?.cancel()}>Interrupt</button>
        <button type="button" onClick={() => session.current?.reset()}>Reset terminal</button>
        <button type="button" onClick={() => { setOpen(false); setStatus('Terminal closed.'); }}>Close terminal</button>
      </div>
      <p role="status" className={styles.status}>{status}</p>
    </>}
  </section>;
}
