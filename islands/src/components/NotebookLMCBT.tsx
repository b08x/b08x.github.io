import { useState, useMemo } from 'react';
import { Copy, Download, RotateCcw, Search, Sliders } from 'lucide-react';
import {
  ANGLES,
  MODULATORS,
  CORE_CHASSIS_XML,
  CORE_CHASSIS_CHARS,
} from '../data/notebooklmCurriculum';
import { useLocalStorage } from '../hooks/useLocalStorage';

type ModeId = 'audio' | 'chat' | 'comic' | 'immersive';

const MODES: Record<ModeId, { label: string; safeLimit: number; hardLimit: number; note: string }> = {
  audio: {
    label: 'Audio Overview (/audio)',
    safeLimit: 4700,
    hardLimit: 5000,
    note: '300-char safety buffer before 5,000 hard truncation.',
  },
  chat: {
    label: 'Configure Chat',
    safeLimit: 9500,
    hardLimit: 10000,
    note: '4x > LEM/SEM blocks + 2-column comparison table.',
  },
  comic: {
    label: 'Comic (/comic)',
    safeLimit: 4700,
    hardLimit: 5000,
    note: 'Nano Banana 3-brief, 6–8 panel visual script.',
  },
  immersive: {
    label: 'Immersive (/immersive)',
    safeLimit: 4700,
    hardLimit: 5000,
    note: 'Lem/Sem + Guest roles within audio ceiling.',
  },
};

export function NotebookLMCBT() {
  const [mode, setMode] = useLocalStorage<ModeId>('nlm_comp_mode', 'audio');
  const [angleId, setAngleId] = useLocalStorage<string>('nlm_comp_angle', ANGLES[0].id);
  const [modulatorId, setModulatorId] = useLocalStorage<string>('nlm_comp_mod', MODULATORS[0].id);
  const [includeChassis, setIncludeChassis] = useLocalStorage<boolean>('nlm_comp_chassis', true);
  const [customFocus, setCustomFocus] = useLocalStorage<string>('nlm_comp_focus', '');
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);

  const modeSpec = MODES[mode];
  const filteredAngles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? ANGLES.filter((a) => a.label.toLowerCase().includes(q) || a.xml.toLowerCase().includes(q)) : ANGLES;
  }, [search]);

  const selectedAngle = ANGLES.find((a) => a.id === angleId) ?? ANGLES[0];
  const selectedMod = MODULATORS.find((m) => m.id === modulatorId) ?? MODULATORS[0];

  const focusBlock = customFocus.trim()
    ? `<source_focus>\n  ${customFocus.trim()}\n</source_focus>`
    : '';

  const compiledXml = [
    includeChassis ? CORE_CHASSIS_XML : '',
    selectedAngle.xml,
    selectedMod.xml,
    focusBlock,
  ]
    .filter(Boolean)
    .join('\n\n');

  // Use accurate character count of the assembled prompt (accounting for full chassis footprint)
  const chassisDelta = includeChassis ? CORE_CHASSIS_CHARS - CORE_CHASSIS_XML.length : 0;
  const totalChars = compiledXml.length + chassisDelta;
  const remaining = modeSpec.safeLimit - totalChars;
  const status = totalChars > modeSpec.hardLimit ? 'over' : totalChars > modeSpec.safeLimit ? 'warn' : 'safe';

  function handleCopy() {
    navigator.clipboard.writeText(compiledXml).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  }

  function handleDownload() {
    const blob = new Blob([compiledXml], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notebooklm-${mode}-${selectedAngle.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    setMode('audio');
    setAngleId(ANGLES[0].id);
    setModulatorId(MODULATORS[0].id);
    setIncludeChassis(true);
    setCustomFocus('');
    setSearch('');
  }

  return (
    <div className="cbt-root">
      <header className="cbt-topbar">
        <div>
          <p className="cbt-kicker">NotebookLM Companion · Prompt &amp; Cartridge Workbench</p>
          <h1 className="cbt-title">Cartridge Assembler &amp; Budget Compiler</h1>
        </div>
        <button type="button" className="cbt-btn" onClick={handleReset}>
          <RotateCcw size={14} aria-hidden="true" />
          Reset
        </button>
      </header>

      <div className="comp-grid">
        <div className="comp-controls">
          <section className="comp-panel" aria-label="Target NotebookLM mode">
            <h2 className="comp-h2">
              <Sliders size={14} aria-hidden="true" /> 1. Target Surface
            </h2>
            <div className="comp-modes" role="radiogroup" aria-label="NotebookLM target mode">
              {(Object.keys(MODES) as ModeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={mode === id}
                  className="comp-mode-btn"
                  onClick={() => setMode(id)}
                >
                  {MODES[id].label}
                </button>
              ))}
            </div>
            <p className="comp-note">{modeSpec.note}</p>
          </section>

          <section className="comp-panel" aria-label="Cartridge selection">
            <h2 className="comp-h2">2. Episode Angle &amp; Modulator</h2>
            <div className="comp-search-wrap">
              <Search size={14} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter angles (e.g. fork, outage, procurement)…"
                aria-label="Filter episode angles"
              />
            </div>

            <div className="comp-angle-list" role="radiogroup" aria-label="Episode angles">
              {filteredAngles.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  role="radio"
                  aria-checked={angleId === a.id}
                  className="cbt-mod-btn"
                  onClick={() => setAngleId(a.id)}
                >
                  <span>{a.label}</span>
                  <span className="cbt-mod-num">{a.chars} ch</span>
                </button>
              ))}
            </div>

            <div className="cbt-field" style={{ marginTop: 'var(--space-3)' }}>
              <label htmlFor="comp-mod-select">Optional Modulator</label>
              <select
                id="comp-mod-select"
                value={modulatorId}
                onChange={(e) => setModulatorId(e.target.value)}
              >
                {MODULATORS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} ({m.chars} ch)
                  </option>
                ))}
              </select>
            </div>

            <label className="comp-check">
              <input
                type="checkbox"
                checked={includeChassis}
                onChange={(e) => setIncludeChassis(e.target.checked)}
              />
              Include Core Chassis (~{CORE_CHASSIS_CHARS} chars)
            </label>
          </section>

          <section className="comp-panel" aria-label="Source focus override">
            <h2 className="comp-h2">3. Source Focus &amp; Constraints (Optional)</h2>
            <textarea
              className="comp-textarea"
              rows={4}
              value={customFocus}
              onChange={(e) => setCustomFocus(e.target.value)}
              placeholder="Paste specific notebook source rules, pinned SHAs, or topic pillars…"
              aria-label="Custom source focus"
            />
          </section>
        </div>

        <aside className="comp-output" aria-label="Compiled prompt output">
          <div className="comp-budget" data-status={status}>
            <div className="cbt-meter">
              <span>
                <strong>{totalChars.toLocaleString()}</strong> / {modeSpec.safeLimit.toLocaleString()} safe
                ({modeSpec.hardLimit.toLocaleString()} hard)
              </span>
              <span>
                {remaining >= 0 ? `${remaining.toLocaleString()} left` : `${Math.abs(remaining).toLocaleString()} over`}
              </span>
            </div>
            <div className="cbt-progress-bar">
              <div
                className="cbt-progress-fill"
                style={{ width: `${Math.min(100, Math.round((totalChars / modeSpec.hardLimit) * 100))}%` }}
              />
            </div>
          </div>

          <div className="comp-actions">
            <button type="button" className="cbt-btn cbt-btn-primary" onClick={handleCopy}>
              <Copy size={14} aria-hidden="true" />
              {copied ? 'Copied for NotebookLM' : 'Copy Prompt'}
            </button>
            <button type="button" className="cbt-btn" onClick={handleDownload}>
              <Download size={14} aria-hidden="true" />
              Export .txt
            </button>
          </div>

          <pre className="cbt-pre">{compiledXml}</pre>
        </aside>
      </div>
    </div>
  );
}
