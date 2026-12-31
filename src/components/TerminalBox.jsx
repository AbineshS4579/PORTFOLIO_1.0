import React, { useRef, useState } from 'react';
import { FaTerminal } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const COMMANDS = ['about', 'skills', 'projects', 'contact'];

function buildResponse(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  const { personalInfo, skills, projects } = portfolioData;

  switch (cmd) {
    case 'about':
      return [
        `${personalInfo.name} — ${personalInfo.degree}`,
        `${personalInfo.college} (${personalInfo.graduation}) | CGPA: ${personalInfo.cgpa}`,
        '',
        ...personalInfo.aboutParagraphs,
      ];
    case 'skills':
      return [
        ...skills.groups.map((g) => `${g.title}: ${g.items.join(', ')}`),
        '',
        skills.statement,
      ];
    case 'projects':
      return projects.map((p, idx) => {
        const live = p.liveUrl ? ` | Live: ${p.liveUrl}` : '';
        return `${idx + 1}. ${p.title} — ${p.githubUrl}${live}`;
      });
    case 'contact':
      return [
        `Email:    ${personalInfo.email}`,
        `Phone:    ${personalInfo.phone}`,
        `GitHub:   ${personalInfo.socials.github}`,
        `LinkedIn: ${personalInfo.socials.linkedin}`,
        `LeetCode: ${personalInfo.socials.leetcode}`,
        `Kattis:   ${personalInfo.socials.kattis}`,
        `X:        ${personalInfo.socials.x}`,
      ];
    default:
      return [
        `Command not found: "${rawCmd.trim()}".`,
        'Available commands: about, skills, projects, contact, clear.',
      ];
  }
}

export default function TerminalBox() {
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState([]);
  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const nextIdRef = useRef(1);

  const runCommand = (rawCmd) => {
    const cleaned = rawCmd.trim();
    if (!cleaned) return;

    if (cleaned.toLowerCase() === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    const entryId = `entry-${nextIdRef.current}`;
    nextIdRef.current += 1;

    const nextEntry = {
      id: entryId,
      command: cleaned,
      lines: buildResponse(cleaned),
    };

    setEntries((prev) => [...prev.slice(-14), nextEntry]);
    setInput('');

    window.requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section id="terminal" className="band band-shadow terminal-band">
      <div className="section-inner">
        <div className="stacked-heading band-header">
          <span className="heading-small">Interactive</span>
          <h2 className="heading-big">TERMINAL.</h2>
        </div>

        <div className="terminal-shell" role="region" aria-label="Interactive portfolio terminal">
          <div className="terminal-bar">
            <div className="terminal-bar-left">
              <FaTerminal size={13} aria-hidden="true" />
              <span className="terminal-title">abinesh@portfolio:~</span>
            </div>
            <div className="terminal-dots" aria-hidden="true">
              <span className="t-dot t-dot-crimson" />
              <span className="t-dot t-dot-cyan" />
              <span className="t-dot t-dot-white" />
            </div>
          </div>

          <div
            ref={outputRef}
            className="terminal-output"
            aria-live="polite"
            onClick={() => inputRef.current?.focus()}
          >
            {entries.length === 0 ? (
              <p className="terminal-empty">
                Type <span>about</span>, <span>skills</span>, <span>projects</span>, or <span>contact</span> — or tap a command below.
              </p>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="terminal-entry">
                  <div className="terminal-cmd-line">
                    <span className="terminal-prompt" aria-hidden="true">$</span>
                    <span>{entry.command}</span>
                  </div>
                  <div className="terminal-response">
                    {entry.lines.map((line, i) => (
                      <p key={i} className={line === '' ? 'terminal-spacer' : 'terminal-line'}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="terminal-chips" aria-label="Quick terminal commands">
            {COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="terminal-chip"
                onClick={() => runCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
            <button
              type="button"
              className="terminal-chip terminal-chip-clear"
              onClick={() => runCommand('clear')}
            >
              clear
            </button>
          </div>

          <form className="terminal-input-row" onSubmit={handleSubmit}>
            <label htmlFor="portfolio-terminal-input" className="sr-only">
              Type a command such as about, skills, projects, or contact
            </label>
            <span className="terminal-prompt" aria-hidden="true">$</span>
            <input
              ref={inputRef}
              id="portfolio-terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type about, skills, projects, or contact..."
              autoComplete="off"
              spellCheck="false"
            />
            <button type="submit" className="terminal-run-btn">
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
