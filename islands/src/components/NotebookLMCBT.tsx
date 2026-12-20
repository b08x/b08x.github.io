import { useState, useMemo } from 'react';
import {
  Copy,
  Download,
  RotateCcw,
  Search,
  Sliders,
  Pin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  ShieldAlert,
  BookOpen,
} from 'lucide-react';
import {
  CORE_CHASSIS_XML,
  CHAT_FULL_BODY,
  CHAT_TRIMMED_BODY,
  EPISODE_ANGLES,
  EPISODE_MODULATORS,
  ALL_CATALOG,
  WORKFLOW_DATA,
  DEFAULT_PILLARS,
} from '../data/notebooklmFullData';
import { useLocalStorage } from '../hooks/useLocalStorage';

type SectionTab = 'assembler' | 'catalog' | 'workflows' | 'steering';
type AsmMode = 'audio' | 'chat';
type WorkflowKey = keyof typeof WORKFLOW_DATA;

interface Pillar {
  title: string;
  lemGap: string;
  semGap: string;
}

const WF_TITLES: Record<WorkflowKey, string> = {
  router: '4-Mode Chat Router',
  budget: 'Audio Budget Pipeline',
  friction: 'Host Friction Loop',
};

const BACKEND_PRESETS: Record<string, { domain: string; angle: string; artifacts: string }> = {
  fde: {
    domain: 'Customer-site FDE fork drift, Helm overlays & support-tier boundaries',
    angle: 'fde_fork_drift',
    artifacts: 'Pinned commit SHAs, Helm diff, reproduction steps',
  },
  sre: {
    domain: '3:00 AM production outage triage, trace continuity & rollback readiness',
    angle: 'pagerduty_outage',
    artifacts: 'UTC timestamps, error budgets, trace IDs',
  },
  iam: {
    domain: 'Enterprise Cloud IAM governance, egress lock-in & least-privilege audit',
    angle: 'hostile_procurement',
    artifacts: 'IAM policy JSON, boundary diagrams, SLA exclusions',
  },
};

export function NotebookLMCBT() {
  const [section, setSection] = useLocalStorage<SectionTab>('nlm_sec', 'assembler');

  // Assembler state
  const [asmMode, setAsmMode] = useLocalStorage<AsmMode>('nlm_asm_mode', 'audio');
  const [angleId, setAngleId] = useLocalStorage<string>('nlm_asm_angle', EPISODE_ANGLES[7].id);
  const [modId, setModId] = useLocalStorage<string>('nlm_asm_mod', 'none');
  const [includeChassis, setIncludeChassis] = useLocalStorage<boolean>('nlm_asm_chassis', true);
  const [guardrail, setGuardrail] = useLocalStorage<string>(
    'nlm_asm_guard',
    'Treat unverified or missing source claims as unconfirmed.',
  );
  const [pillars, setPillars] = useLocalStorage<Pillar[]>(
    'nlm_asm_pillars',
    DEFAULT_PILLARS.map((p) => ({ ...p })),
  );
  const [chatVariant, setChatVariant] = useLocalStorage<'full' | 'trimmed'>('nlm_chat_var', 'full');
  const [cfgDomain, setCfgDomain] = useLocalStorage<string>('nlm_cfg_domain', 'AUTO');
  const [cfgAngle, setCfgAngle] = useLocalStorage<string>('nlm_cfg_angle', 'AUTO');
  const [cfgArtifacts, setCfgArtifacts] = useLocalStorage<string>('nlm_cfg_artifacts', 'AUTO');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Catalog state
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [selectedCatalogId, setSelectedCatalogId] = useLocalStorage<string>(
    'nlm_cat_sel',
    ALL_CATALOG[0].id,
  );
  const [pinnedIds, setPinnedIds] = useLocalStorage<string[]>('nlm_pinned', [
    'fde_fork_drift',
    'base_chat_trimmed',
  ]);

  // Workflow state
  const [wfKey, setWfKey] = useState<WorkflowKey>('router');
  const [wfNodeId, setWfNodeId] = useState<string>(WORKFLOW_DATA.router.order[0]);

  const currentWf = WORKFLOW_DATA[wfKey];
  const wfOrder = currentWf.order as readonly string[];
  const activeWfNodeId = wfOrder.includes(wfNodeId) ? wfNodeId : wfOrder[0];
  const activeWfNode = (currentWf.nodes as Record<string, {
    kicker: string;
    title: string;
    badge: string;
    desc: string;
    rules: readonly string[];
    catalogId?: string;
  }>)[activeWfNodeId];

  // Filtered catalog
  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_CATALOG.filter((item) => {
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.scene.toLowerCase().includes(q) ||
        item.xml.toLowerCase().includes(q)
      );
    });
  }, [search, catFilter]);

  const selectedCatalog =
    filteredCatalog.find((c) => c.id === selectedCatalogId) ??
    ALL_CATALOG.find((c) => c.id === selectedCatalogId) ??
    ALL_CATALOG[0];

  // Build assembled payload
  const assembled = useMemo(() => {
    if (asmMode === 'chat') {
      const cfg = `<template_config>\nDOMAIN_SCOPE: ${cfgDomain}\nDEFAULT_ANGLE: ${cfgAngle}\nTARGET_ARTIFACTS: ${cfgArtifacts}\n</template_config>`;
      const body = chatVariant === 'trimmed' ? CHAT_TRIMMED_BODY : CHAT_FULL_BODY;
      const text = `${cfg}\n\n${body}`;
      return {
        text,
        totalChars: text.length,
        safeLimit: 9500,
        hardLimit: 10000,
      };
    }

    const parts: string[] = [];
    if (includeChassis) parts.push(CORE_CHASSIS_XML);
    const angleObj = EPISODE_ANGLES.find((a) => a.id === angleId);
    if (angleObj) parts.push(angleObj.xml);
    const modObj = EPISODE_MODULATORS.find((m) => m.id === modId);
    if (modObj) parts.push(modObj.xml);

    const pillarLines = pillars
      .map(
        (p, i) =>
          `${i + 1}. ${p.title}: Lem challenges (${p.lemGap}); Sem exposes (${p.semGap}).`,
      )
      .join('\n');
    parts.push(
      `<source_focus>\nCover these four source pillars in sequence:\n${pillarLines}\n${guardrail}\n</source_focus>`,
    );

    const text = parts.join('\n\n');
    return {
      text,
      totalChars: text.length,
      safeLimit: includeChassis ? 4700 : 2355,
      hardLimit: includeChassis ? 5000 : 2655,
    };
  }, [
    asmMode,
    cfgDomain,
    cfgAngle,
    cfgArtifacts,
    chatVariant,
    includeChassis,
    angleId,
    modId,
    pillars,
    guardrail,
  ]);

  const budgetStatus =
    assembled.totalChars > assembled.hardLimit
      ? 'over'
      : assembled.totalChars > assembled.safeLimit
        ? 'warn'
        : 'safe';
  const remaining = assembled.safeLimit - assembled.totalChars;

  function copyText(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    });
  }

  function exportTxt() {
    const blob = new Blob([assembled.text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = asmMode === 'chat' ? `notebooklm-chat-${chatVariant}.txt` : `notebooklm-audio-${angleId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function loadIntoAssembler(id: string) {
    const entry = ALL_CATALOG.find((x) => x.id === id);
    if (!entry) return;
    if (entry.category === 'angle') {
      setAsmMode('audio');
      setAngleId(entry.id);
    } else if (entry.category === 'modulator') {
      setAsmMode('audio');
      setModId(entry.id);
    } else if (entry.id === 'base_chat_full') {
      setAsmMode('chat');
      setChatVariant('full');
    } else if (entry.id === 'base_chat_trimmed') {
      setAsmMode('chat');
      setChatVariant('trimmed');
    }
    setSection('assembler');
  }

  function togglePin(id: string) {
    setPinnedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function resetAssembler() {
    setAngleId(EPISODE_ANGLES[7].id);
    setModId('none');
    setIncludeChassis(true);
    setPillars(DEFAULT_PILLARS.map((p) => ({ ...p })));
    setGuardrail('Treat unverified or missing source claims as unconfirmed.');
    setCfgDomain('AUTO');
    setCfgAngle('AUTO');
    setCfgArtifacts('AUTO');
  }

  return (
    <div className="cbt-root">
      <header className="cbt-topbar">
        <div>
          <p className="cbt-kicker">NotebookLM Companion · Prompt &amp; Cartridge Workbench</p>
          <h1 className="cbt-title">Backend Context &amp; Template Knowledge Base</h1>
        </div>
        <nav className="comp-nav-tabs" role="tablist" aria-label="Companion sections">
          <button
            type="button"
            role="tab"
            aria-selected={section === 'assembler'}
            className="comp-tab-btn"
            onClick={() => setSection('assembler')}
          >
            <Sliders size={14} aria-hidden="true" />
            Assembler
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'catalog'}
            className="comp-tab-btn"
            onClick={() => setSection('catalog')}
          >
            <Search size={14} aria-hidden="true" />
            Directory ({ALL_CATALOG.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'workflows'}
            className="comp-tab-btn"
            onClick={() => setSection('workflows')}
          >
            <GitBranch size={14} aria-hidden="true" />
            Workflows
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'steering'}
            className="comp-tab-btn"
            onClick={() => setSection('steering')}
          >
            <ShieldAlert size={14} aria-hidden="true" />
            RLHF Matrix
          </button>
        </nav>
      </header>

      {section === 'assembler' && (
        <div className="comp-grid">
          <div className="comp-controls">
            <section className="comp-panel">
              <div className="comp-panel-hd">
                <h2 className="comp-h2">Target Compiler Mode</h2>
                <button type="button" className="cbt-btn" onClick={resetAssembler}>
                  <RotateCcw size={13} aria-hidden="true" />
                  Reset
                </button>
              </div>
              <div className="comp-modes" role="radiogroup" aria-label="Compiler mode">
                <button
                  type="button"
                  role="radio"
                  aria-checked={asmMode === 'audio'}
                  className="comp-mode-btn"
                  onClick={() => setAsmMode('audio')}
                >
                  Audio Overview XML (&le; 4,700)
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={asmMode === 'chat'}
                  className="comp-mode-btn"
                  onClick={() => setAsmMode('chat')}
                >
                  Configure Chat (&le; 10,000)
                </button>
              </div>
            </section>

            {asmMode === 'audio' ? (
              <>
                <section className="comp-panel">
                  <h2 className="comp-h2">Episode Angle &amp; Modulator</h2>
                  <div className="cbt-field">
                    <label htmlFor="asm-angle">Episode Angle Cartridge (12)</label>
                    <select
                      id="asm-angle"
                      value={angleId}
                      onChange={(e) => setAngleId(e.target.value)}
                    >
                      {EPISODE_ANGLES.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.title} ({a.xml.length} ch)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="cbt-field" style={{ marginTop: 'var(--space-3)' }}>
                    <label htmlFor="asm-mod">Optional Modulator (7)</label>
                    <select
                      id="asm-mod"
                      value={modId}
                      onChange={(e) => setModId(e.target.value)}
                    >
                      <option value="none">None (Base Angle Only)</option>
                      {EPISODE_MODULATORS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.title} ({m.xml.length} ch)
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
                    Include Core Chassis ({CORE_CHASSIS_XML.length.toLocaleString()} chars)
                  </label>
                </section>

                <section className="comp-panel">
                  <h2 className="comp-h2">4 Sequential Focus Pillars</h2>
                  <div className="comp-pillars">
                    {pillars.map((p, idx) => (
                      <div key={idx} className="comp-pillar-row">
                        <input
                          type="text"
                          aria-label={`Pillar ${idx + 1} title`}
                          value={p.title}
                          onChange={(e) => {
                            const next = [...pillars];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setPillars(next);
                          }}
                        />
                        <div className="comp-pillar-sub">
                          <input
                            type="text"
                            aria-label={`Pillar ${idx + 1} Lem challenge`}
                            value={p.lemGap}
                            onChange={(e) => {
                              const next = [...pillars];
                              next[idx] = { ...next[idx], lemGap: e.target.value };
                              setPillars(next);
                            }}
                          />
                          <input
                            type="text"
                            aria-label={`Pillar ${idx + 1} Sem exposure`}
                            value={p.semGap}
                            onChange={(e) => {
                              const next = [...pillars];
                              next[idx] = { ...next[idx], semGap: e.target.value };
                              setPillars(next);
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cbt-field" style={{ marginTop: 'var(--space-3)' }}>
                    <label htmlFor="asm-guard">Anti-Hallucination Guardrail</label>
                    <input
                      id="asm-guard"
                      type="text"
                      value={guardrail}
                      onChange={(e) => setGuardrail(e.target.value)}
                    />
                  </div>
                </section>
              </>
            ) : (
              <section className="comp-panel">
                <h2 className="comp-h2">&lt;template_config&gt; &amp; Chat Body</h2>
                <div className="comp-presets">
                  {Object.entries(BACKEND_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      type="button"
                      className="cbt-btn"
                      onClick={() => {
                        setCfgDomain(preset.domain);
                        setCfgAngle(preset.angle);
                        setCfgArtifacts(preset.artifacts);
                      }}
                    >
                      Preset: {key.toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="cbt-field" style={{ marginTop: 'var(--space-3)' }}>
                  <label htmlFor="chat-var">Router Body Variant</label>
                  <select
                    id="chat-var"
                    value={chatVariant}
                    onChange={(e) => setChatVariant(e.target.value as 'full' | 'trimmed')}
                  >
                    <option value="full">Full 4-Mode Router ({CHAT_FULL_BODY.length} ch)</option>
                    <option value="trimmed">Trimmed 4-Mode Router ({CHAT_TRIMMED_BODY.length} ch)</option>
                  </select>
                </div>
                <div className="cbt-field" style={{ marginTop: 'var(--space-2)' }}>
                  <label htmlFor="cfg-domain">DOMAIN_SCOPE</label>
                  <input
                    id="cfg-domain"
                    type="text"
                    value={cfgDomain}
                    onChange={(e) => setCfgDomain(e.target.value)}
                  />
                </div>
                <div className="cbt-field" style={{ marginTop: 'var(--space-2)' }}>
                  <label htmlFor="cfg-angle">DEFAULT_ANGLE</label>
                  <input
                    id="cfg-angle"
                    type="text"
                    value={cfgAngle}
                    onChange={(e) => setCfgAngle(e.target.value)}
                  />
                </div>
                <div className="cbt-field" style={{ marginTop: 'var(--space-2)' }}>
                  <label htmlFor="cfg-artifacts">TARGET_ARTIFACTS</label>
                  <input
                    id="cfg-artifacts"
                    type="text"
                    value={cfgArtifacts}
                    onChange={(e) => setCfgArtifacts(e.target.value)}
                  />
                </div>
              </section>
            )}
          </div>

          <aside className="comp-output" aria-label="Compiled output">
            <div className="comp-budget" data-status={budgetStatus}>
              <div className="cbt-meter">
                <span>
                  <strong>{assembled.totalChars.toLocaleString()}</strong> /{' '}
                  {assembled.safeLimit.toLocaleString()} safe ({assembled.hardLimit.toLocaleString()} hard)
                </span>
                <span>
                  {remaining >= 0
                    ? `${remaining.toLocaleString()} left`
                    : `${Math.abs(remaining).toLocaleString()} over`}
                </span>
              </div>
              <div className="cbt-progress-bar">
                <div
                  className="cbt-progress-fill"
                  style={{
                    width: `${Math.min(100, Math.round((assembled.totalChars / assembled.hardLimit) * 100))}%`,
                  }}
                />
              </div>
            </div>
            <div className="comp-actions">
              <button
                type="button"
                className="cbt-btn cbt-btn-primary"
                onClick={() => copyText(assembled.text, 'asm')}
              >
                <Copy size={14} aria-hidden="true" />
                {copiedKey === 'asm' ? 'Copied for NotebookLM' : 'Copy Prompt'}
              </button>
              <button type="button" className="cbt-btn" onClick={exportTxt}>
                <Download size={14} aria-hidden="true" />
                Export .txt
              </button>
            </div>
            <pre className="cbt-pre">{assembled.text}</pre>
          </aside>
        </div>
      )}

      {section === 'catalog' && (
        <div className="comp-catalog-wrap">
          {pinnedIds.length > 0 && (
            <div className="comp-pinboard">
              <span className="comp-pin-label">Pinned:</span>
              {pinnedIds.map((pid) => {
                const entry = ALL_CATALOG.find((x) => x.id === pid);
                if (!entry) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    className="cbt-btn"
                    onClick={() => setSelectedCatalogId(pid)}
                  >
                    {entry.title}
                  </button>
                );
              })}
            </div>
          )}

          <div className="comp-filter-bar">
            <div className="comp-search-wrap" style={{ flex: 1, marginBottom: 0 }}>
              <Search size={14} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search 26 templates, angles, modulators, motifs…"
                aria-label="Search template directory"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              aria-label="Filter by category"
              className="comp-select-inline"
            >
              <option value="all">All Types ({ALL_CATALOG.length})</option>
              <option value="angle">Episode Angles (12)</option>
              <option value="modulator">Modulators (7)</option>
              <option value="base">Base Templates (3)</option>
              <option value="mode">Compiler Modes (4)</option>
            </select>
          </div>

          <div className="comp-grid">
            <div className="comp-panel comp-cat-list" role="list">
              {filteredCatalog.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="cbt-mod-btn"
                  aria-current={selectedCatalog.id === item.id ? 'true' : undefined}
                  onClick={() => setSelectedCatalogId(item.id)}
                >
                  <span>{item.title}</span>
                  <span className="cbt-mod-num">{item.xml.length} ch</span>
                </button>
              ))}
            </div>

            <aside className="comp-panel comp-cat-detail">
              <div className="comp-panel-hd">
                <div>
                  <span className="cbt-kicker">{selectedCatalog.categoryLabel}</span>
                  <h2 className="comp-stage-title">{selectedCatalog.title}</h2>
                </div>
                <button
                  type="button"
                  className="cbt-btn"
                  onClick={() => togglePin(selectedCatalog.id)}
                >
                  <Pin size={13} aria-hidden="true" />
                  {pinnedIds.includes(selectedCatalog.id) ? 'Unpin' : 'Pin'}
                </button>
              </div>
              <p className="comp-note" style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>
                {selectedCatalog.scene}
              </p>
              <div className="comp-actions" style={{ marginBottom: 'var(--space-3)' }}>
                {(selectedCatalog.category === 'angle' ||
                  selectedCatalog.category === 'modulator' ||
                  selectedCatalog.id === 'base_chat_full' ||
                  selectedCatalog.id === 'base_chat_trimmed') && (
                  <button
                    type="button"
                    className="cbt-btn cbt-btn-primary"
                    onClick={() => loadIntoAssembler(selectedCatalog.id)}
                  >
                    <ArrowUpRight size={14} aria-hidden="true" />
                    Load into Assembler
                  </button>
                )}
                <button
                  type="button"
                  className="cbt-btn"
                  onClick={() => copyText(selectedCatalog.xml, 'cat')}
                >
                  <Copy size={14} aria-hidden="true" />
                  {copiedKey === 'cat' ? 'Copied' : 'Copy Snippet'}
                </button>
              </div>
              <pre className="cbt-pre">{selectedCatalog.xml}</pre>
            </aside>
          </div>
        </div>
      )}

      {section === 'workflows' && (
        <div className="comp-panel">
          <div className="comp-panel-hd">
            <div className="comp-modes" role="tablist" aria-label="Workflow schematics">
              {(Object.keys(WORKFLOW_DATA) as WorkflowKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={wfKey === k}
                  className="comp-mode-btn"
                  onClick={() => {
                    setWfKey(k);
                    setWfNodeId(WORKFLOW_DATA[k].order[0]);
                  }}
                >
                  {WF_TITLES[k]}
                </button>
              ))}
            </div>
            <div className="comp-actions">
              <button
                type="button"
                className="cbt-btn"
                onClick={() => {
                  const idx = wfOrder.indexOf(activeWfNodeId);
                  setWfNodeId(wfOrder[(idx - 1 + wfOrder.length) % wfOrder.length]);
                }}
              >
                <ChevronLeft size={14} aria-hidden="true" /> Prev
              </button>
              <button
                type="button"
                className="cbt-btn"
                onClick={() => {
                  const idx = wfOrder.indexOf(activeWfNodeId);
                  setWfNodeId(wfOrder[(idx + 1) % wfOrder.length]);
                }}
              >
                Next <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="comp-grid" style={{ marginTop: 'var(--space-4)' }}>
            <div className="comp-angle-list">
              {wfOrder.map((nid, idx) => {
                const n = (currentWf.nodes as Record<string, { title: string; badge: string }>)[nid];
                return (
                  <button
                    key={nid}
                    type="button"
                    className="cbt-mod-btn"
                    aria-current={activeWfNodeId === nid ? 'step' : undefined}
                    onClick={() => setWfNodeId(nid)}
                  >
                    <span>
                      <strong>0{idx + 1}</strong> · {n.title}
                    </span>
                    <span className="cbt-mod-num">{n.badge}</span>
                  </button>
                );
              })}
            </div>

            <aside className="comp-panel" style={{ background: 'var(--surface)' }}>
              <span className="cbt-kicker">{activeWfNode.kicker}</span>
              <h3 className="comp-stage-title">{activeWfNode.title}</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-2)' }}>{activeWfNode.desc}</p>
              <ul className="comp-rules-list">
                {activeWfNode.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {activeWfNode.catalogId && (
                <button
                  type="button"
                  className="cbt-btn cbt-btn-primary"
                  onClick={() => {
                    setSelectedCatalogId(activeWfNode.catalogId!);
                    setSection('catalog');
                  }}
                >
                  <BookOpen size={14} aria-hidden="true" />
                  Inspect in Directory
                </button>
              )}
            </aside>
          </div>
        </div>
      )}

      {section === 'steering' && (
        <div className="comp-grid">
          <section className="comp-panel">
            <h2 className="comp-h2">RLHF Override Constraints</h2>
            <div className="comp-rules-cards">
              <div className="comp-rule-card">
                <strong>01 · Productive Friction</strong>
                <p>
                  Lem enforces an intake-blocking reflex (prerequisites, commit SHAs, exclusions); Sem
                  enforces an anti-closure reflex (unpacks wrappers &amp; shortcut claims).
                </p>
              </div>
              <div className="comp-rule-card">
                <strong>02 · Operational Negation</strong>
                <p>
                  Bans agreement filler (&ldquo;Right&rdquo;, &ldquo;Exactly&rdquo;, &ldquo;Great insight&rdquo;) and
                  optimistic wrap-ups. Zero inline backticks in dialogue prose.
                </p>
              </div>
              <div className="comp-rule-card">
                <strong>03 · Two-Phase Naming Protocol</strong>
                <p>
                  Turns 1–2 unpack &ldquo;Large/Small Language Model&rdquo; to Lem &amp; Sem; Turns 3+ lock
                  exclusively to &ldquo;Lem&rdquo; and &ldquo;Sem&rdquo; every 2–3 exchanges.
                </p>
              </div>
            </div>
          </section>

          <section className="comp-panel">
            <h2 className="comp-h2">Surface Ceilings &amp; Host Matrix</h2>
            <table className="comp-table">
              <thead>
                <tr>
                  <th>Surface</th>
                  <th>Hard Limit</th>
                  <th>Safe Target</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Audio Overview Custom</td>
                  <td>5,000</td>
                  <td>&le; 4,700</td>
                </tr>
                <tr>
                  <td>Immersive (Beta) Custom</td>
                  <td>5,000</td>
                  <td>&le; 4,700</td>
                </tr>
                <tr>
                  <td>Configure Chat Custom</td>
                  <td>10,000</td>
                  <td>Full / Trimmed</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      )}
    </div>
  );
}
