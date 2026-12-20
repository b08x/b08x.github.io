---
layout: notes
permalink: /agent-patterns-text-pipelines/
title: "Agent Patterns & Text Pipelines"
description: "14 pipeline components across two tracks — each paired with a concept primer, tradeoff notes, runnable Ruby demo, slide deck, and agent digest."
status: "Active"
timeframe: "2026"
tags: [ruby, agents, rag, text-processing]
---
<style>
  .ap-page { display: flex; flex-direction: column; gap: var(--space-6); }

  /* ── Hero ── */
  .ap-hero {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: var(--space-4);
    padding-bottom: var(--space-5);
    border-bottom: var(--border-width) solid var(--border);
  }
  .ap-hero-copy { max-width: 64ch; }
  .ap-crumbs {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2);
    margin-bottom: var(--space-2);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--rust);
  }
  .ap-crumbs a { color: var(--rust); text-decoration: none; }
  .ap-crumbs a:hover { color: var(--foreground); }
  .ap-status {
    padding: 2px 8px;
    border: var(--border-width) solid var(--border-2);
    border-radius: var(--radius-xs);
    background: var(--surface);
    color: var(--text-2);
  }
  .ap-title {
    margin: 0 0 var(--space-2);
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    font-weight: var(--weight-bold);
    line-height: 1.1;
    letter-spacing: var(--tracking-tighter);
  }
  .ap-lede { margin: 0; font-size: var(--text-base); color: var(--text-2); line-height: var(--leading-normal); }
  .ap-tags { display: flex; flex-wrap: wrap; gap: var(--space-2); }
  .ap-chip {
    padding: 4px 10px;
    border: var(--border-width) solid var(--border-2);
    border-radius: var(--radius-sm);
    background: var(--surface);
    font-family: var(--font-code);
    font-size: var(--text-xs);
    color: var(--text-2);
    text-decoration: none;
  }
  a.ap-chip:hover { border-color: var(--accent); color: var(--foreground); }

  /* ── Center Split: Spine + Grid Stage ── */
  .ap-split {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
    align-items: stretch;
  }
  @media (min-width: 900px) {
    .ap-split { grid-template-columns: minmax(260px, 320px) minmax(0, 1fr); }
  }

  .ap-spine {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-4);
    background: var(--card);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-lg);
  }
  .ap-spine-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-2);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--rust);
  }
  .ap-spine-sub { color: var(--muted); text-transform: none; letter-spacing: 0; }

  .ap-comp-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-2);
    width: 100%;
    text-align: left;
    padding: var(--space-2) var(--space-3);
    background: var(--background);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-md);
    color: var(--text-2);
    font-family: var(--font-body);
    font-size: var(--text-sm);
    cursor: pointer;
  }
  .ap-comp-btn:hover { border-color: var(--border-2); color: var(--foreground); }
  .ap-comp-btn[aria-current="step"] {
    background: var(--accent-soft);
    border-color: var(--accent);
    color: var(--foreground);
    font-weight: var(--weight-semibold);
  }
  .ap-comp-num { font-family: var(--font-code); font-size: var(--text-xs); color: var(--rust); margin-right: var(--space-2); }
  .ap-comp-deck { font-family: var(--font-code); font-size: var(--text-2xs); color: var(--muted); }

  .ap-support {
    margin-top: auto;
    padding: var(--space-3);
    background: var(--background);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-md);
  }
  .ap-support-kicker {
    display: block;
    margin-bottom: var(--space-1);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--rust);
  }
  .ap-support p { margin: 0; font-family: var(--font-code); font-size: var(--text-2xs); line-height: 1.6; color: var(--text-2); }

  /* ── Deck Stage ── */
  .ap-stage {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: var(--space-5);
    background-color: var(--card);
    background-image:
      linear-gradient(to right, color-mix(in oklab, var(--border) 35%, transparent) 1px, transparent 1px),
      linear-gradient(to bottom, color-mix(in oklab, var(--border) 35%, transparent) 1px, transparent 1px);
    background-size: 28px 28px;
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-lg);
    min-height: 380px;
  }
  .ap-stage-top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
  }
  .ap-stage-nav { display: flex; align-items: center; gap: var(--space-2); font-family: var(--font-code); font-size: var(--text-xs); color: var(--muted); }
  .ap-icon-btn {
    width: 30px;
    height: 30px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: var(--border-width) solid var(--border-2);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--foreground);
    cursor: pointer;
  }
  .ap-icon-btn:hover { border-color: var(--accent); }

  .ap-slide-body { margin-block: var(--space-6); max-width: 56ch; }
  .ap-slide-kicker {
    display: block;
    margin-bottom: var(--space-2);
    font-family: var(--font-code);
    font-size: var(--text-xs);
    font-weight: var(--weight-bold);
    letter-spacing: var(--tracking-widest);
    text-transform: uppercase;
    color: var(--accent-hi);
  }
  .ap-slide-h2 {
    margin: 0 0 var(--space-3);
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    font-weight: var(--weight-bold);
    line-height: 1.08;
    letter-spacing: var(--tracking-tighter);
  }
  .ap-slide-h2 em { font-style: normal; color: var(--accent-hi); display: block; }
  .ap-slide-desc { margin: 0; font-size: var(--text-base); color: var(--text-2); line-height: var(--leading-normal); }

  .ap-stage-foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
    padding-top: var(--space-4);
    border-top: var(--border-width) dashed var(--border-2);
    font-family: var(--font-code);
    font-size: var(--text-xs);
    color: var(--muted);
  }
  .ap-stage-actions { display: flex; flex-wrap: wrap; gap: var(--space-2); }

  /* ── Bottom Guide Architecture Panel ── */
  .ap-guide {
    padding: var(--space-5);
    background: var(--card);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-lg);
  }
  .ap-guide-hd {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
    margin-bottom: var(--space-4);
  }
  .ap-guide-kicker {
    margin: 0;
    font-family: var(--font-code);
    font-size: var(--text-xs);
    font-weight: var(--weight-bold);
    letter-spacing: var(--tracking-widest);
    text-transform: uppercase;
    color: var(--rust);
  }
  .ap-tabs { display: flex; flex-wrap: wrap; gap: var(--space-2); }
  .ap-tab {
    padding: 5px 12px;
    border: var(--border-width) solid var(--border-2);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--text-2);
    font-family: var(--font-code);
    font-size: var(--text-xs);
    cursor: pointer;
  }
  .ap-tab[aria-selected="true"] {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--heading);
    font-weight: var(--weight-bold);
  }
  .ap-tracks {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
  @media (min-width: 760px) {
    .ap-tracks { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  .ap-track-card {
    padding: var(--space-4);
    background: var(--background);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-md);
  }
  .ap-track-kicker {
    display: block;
    margin-bottom: var(--space-1);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--rust);
  }
  .ap-track-card h3 { margin: 0 0 var(--space-2); font-size: var(--text-md); color: var(--foreground); }
  .ap-track-card p { margin: 0; font-size: var(--text-sm); color: var(--text-2); line-height: var(--leading-normal); }
</style>

<div class="ap-page">
  <header class="ap-hero">
    <div class="ap-hero-copy">
      <div class="ap-crumbs">
        <a href="/projects/">Projects</a>
        <span aria-hidden="true">›</span>
        <span>Agent Patterns &amp; Text Pipelines</span>
        <span class="ap-status">{{ page.status }} · {{ page.timeframe }}</span>
      </div>
      <h1 class="ap-title">{{ page.title }}</h1>
      <p class="ap-lede">{{ page.description }}</p>
    </div>
    <div class="ap-tags">
      {% for tag in page.tags %}
      <a class="ap-chip" href="/tags/{{ tag | slugify }}/">#{{ tag }}</a>
      {% endfor %}
      <a class="ap-chip" href="https://github.com/b08x/rb-nlp-docs" target="_blank" rel="noopener noreferrer">github.com/b08x/rb-nlp-docs ↗</a>
    </div>
  </header>

  <section class="ap-split" aria-label="Component spine and slide deck preview">
    <aside class="ap-spine">
      <div class="ap-spine-hd">
        <span>Component Spine</span>
        <span class="ap-spine-sub">7 core · 7 support</span>
      </div>

      <button type="button" class="ap-comp-btn" aria-current="step" data-ap-idx="0">
        <span><span class="ap-comp-num">01</span>Ingester</span>
        <span class="ap-comp-deck">deck</span>
      </button>
      <button type="button" class="ap-comp-btn" data-ap-idx="1">
        <span><span class="ap-comp-num">02</span>Segmenter / Chunker</span>
        <span class="ap-comp-deck">deck</span>
      </button>
      <button type="button" class="ap-comp-btn" data-ap-idx="2">
        <span><span class="ap-comp-num">03</span>Embedder + Vector Store</span>
        <span class="ap-comp-deck">deck</span>
      </button>
      <button type="button" class="ap-comp-btn" data-ap-idx="3">
        <span><span class="ap-comp-num">04</span>Retriever + Reranker</span>
        <span class="ap-comp-deck">deck</span>
      </button>
      <button type="button" class="ap-comp-btn" data-ap-idx="4">
        <span><span class="ap-comp-num">05</span>Orchestrator</span>
        <span class="ap-comp-deck">deck</span>
      </button>
      <button type="button" class="ap-comp-btn" data-ap-idx="5">
        <span><span class="ap-comp-num">06</span>Verifier</span>
        <span class="ap-comp-deck">deck</span>
      </button>
      <button type="button" class="ap-comp-btn" data-ap-idx="6">
        <span><span class="ap-comp-num">07</span>Tool / LLM Provider</span>
        <span class="ap-comp-deck">deck</span>
      </button>

      <div class="ap-support">
        <span class="ap-support-kicker">Supporting Modules</span>
        <p>Normalizer · Annotator · Lineage / State · Evaluator · Router · Blueprints · Quality Gate</p>
      </div>
    </aside>

    <div class="ap-stage" aria-live="polite">
      <div class="ap-stage-top">
        <a class="ap-chip" href="/agent-patterns-text-pipelines/decks/nlp-pipeline-architecture/">← all slide decks (12)</a>
        <div class="ap-stage-nav">
          <span data-ap-counter>Slide 01 / 07</span>
          <button type="button" class="ap-icon-btn" aria-label="Previous component" data-ap-prev>‹</button>
          <button type="button" class="ap-icon-btn" aria-label="Next component" data-ap-next>›</button>
        </div>
      </div>

      <div class="ap-slide-body">
        <span class="ap-slide-kicker" data-ap-kicker>VERSIONED INGESTION</span>
        <h2 class="ap-slide-h2">
          <span data-ap-h-top>Identity first.</span>
          <em data-ap-h-sub>Version every byte.</em>
        </h2>
        <p class="ap-slide-desc" data-ap-desc>
          The ingester turns files into versioned, provenance-carrying documents so every downstream artifact can cite exact source bytes.
        </p>
      </div>

      <div class="ap-stage-foot">
        <span data-ap-demo>component deck · demo: examples/ingester/demo.rb</span>
        <div class="ap-stage-actions">
          <span class="ap-chip" data-ap-cmd>just demo-ingester</span>
          <a class="ap-chip" href="/agent-patterns-text-pipelines/decks/ingester/" data-ap-link>Open Deck →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ap-guide" aria-label="Guide architecture and workflow">
    <div class="ap-guide-hd">
      <h2 class="ap-guide-kicker">Guide Architecture &amp; Workflow</h2>
      <div class="ap-tabs" role="tablist" aria-label="Guide sections">
        <button type="button" role="tab" class="ap-tab" aria-selected="true" data-ap-tab="tracks">Overview &amp; Tracks</button>
        <button type="button" role="tab" class="ap-tab" aria-selected="false" data-ap-tab="paths">Reading Paths</button>
        <button type="button" role="tab" class="ap-tab" aria-selected="false" data-ap-tab="decks">Architecture Decks</button>
      </div>
    </div>

    <div class="ap-tracks" data-ap-panel="tracks">
      <div class="ap-track-card">
        <span class="ap-track-kicker">Track 01 · Agent Patterns</span>
        <h3>Orchestration &amp; Quality Gates</h3>
        <p>Orchestration, routing, verification, blueprint-first generation, quality gates, and command-driven workflows.</p>
      </div>
      <div class="ap-track-card">
        <span class="ap-track-kicker">Track 02 · Text Processing</span>
        <h3>Ingestion, Embeddings &amp; Lineage</h3>
        <p>Ingestion, segmentation, normalization, annotation, embedding, retrieval, and byte-level provenance lineage.</p>
      </div>
    </div>

    <div class="ap-tracks" data-ap-panel="paths" hidden>
      <div class="ap-track-card">
        <span class="ap-track-kicker">Newcomer &amp; Practitioner</span>
        <h3>Step-by-Step Spine</h3>
        <p>Start with Text Processing (Ingester → Segmenter → Embedder → Retriever), then move to Agent Patterns (Orchestrator → Verifier → Provider).</p>
      </div>
      <div class="ap-track-card">
        <span class="ap-track-kicker">Agent Digest Reader</span>
        <h3>YAML Frontmatter Contract</h3>
        <p>Every component page ends with an <code>Agent digest</code> block (<code>name</code>, <code>purpose</code>, <code>inputs</code>, <code>outputs</code>, <code>failure_modes</code>).</p>
      </div>
    </div>

    <div class="ap-tracks" data-ap-panel="decks" hidden>
      <div class="ap-track-card">
        <span class="ap-track-kicker">Architecture &amp; Algorithms</span>
        <h3>System Deep Dives</h3>
        <p>
          <a href="/agent-patterns-text-pipelines/decks/nlp-pipeline-architecture/">NLP Pipeline</a> ·
          <a href="/agent-patterns-text-pipelines/decks/data-flow-architecture/">Data Flow</a> ·
          <a href="/agent-patterns-text-pipelines/decks/segmentation-architecture/">Segmentation</a> ·
          <a href="/agent-patterns-text-pipelines/decks/chunking-algorithms/">Chunking Algorithms</a> ·
          <a href="/agent-patterns-text-pipelines/decks/llm-routing-architecture/">Multi-Provider Routing</a>
        </p>
      </div>
      <div class="ap-track-card">
        <span class="ap-track-kicker">Core Component Decks</span>
        <h3>Runnable Ruby Demos</h3>
        <p>Each core component ships a standalone slide deck and a runnable Ruby demo under <code>examples/&lt;component&gt;/demo.rb</code>.</p>
      </div>
    </div>
  </section>
</div>

<script>
  (function () {
    var SLIDES = [
      {
        kicker: 'VERSIONED INGESTION',
        top: 'Identity first.',
        sub: 'Version every byte.',
        desc: 'The ingester turns files into versioned, provenance-carrying documents so every downstream artifact can cite exact source bytes.',
        demo: 'component deck · demo: examples/ingester/demo.rb',
        cmd: 'just demo-ingester',
        url: '/agent-patterns-text-pipelines/decks/ingester/'
      },
      {
        kicker: 'CLAUSE-AWARE SEGMENTATION',
        top: 'Split by meaning.',
        sub: 'Preserve boundaries.',
        desc: 'Structural and semantic chunkers preserve clause boundaries and heading context so retrieval never severs a claim from its evidence.',
        demo: 'component deck · demo: examples/segmenter/demo.rb',
        cmd: 'just demo-segmenter',
        url: '/agent-patterns-text-pipelines/decks/segmenter/'
      },
      {
        kicker: 'VECTOR INDEXING',
        top: 'Dense vectors.',
        sub: 'Deterministic store.',
        desc: 'Embedders pair local or API models with pgvector HNSW storage, tracking model versions and vector dimensions per chunk.',
        demo: 'component deck · demo: examples/embedder/demo.rb',
        cmd: 'just demo-embedder',
        url: '/agent-patterns-text-pipelines/decks/embedder-store/'
      },
      {
        kicker: 'HYBRID RETRIEVAL',
        top: 'Recall broadly.',
        sub: 'Rerank with precision.',
        desc: 'Combines lexical BM25 and dense cosine similarity before cross-encoder reranking filters out plausible-sounding noise.',
        demo: 'component deck · demo: examples/retriever/demo.rb',
        cmd: 'just demo-retriever',
        url: '/agent-patterns-text-pipelines/decks/retriever-reranker/'
      },
      {
        kicker: 'AGENT ORCHESTRATION',
        top: 'Explicit state.',
        sub: 'Bounded tool loops.',
        desc: 'Coordinates multi-step agent execution with explicit state transitions, retry budgets, and deterministic handoffs.',
        demo: 'component deck · demo: examples/orchestrator/demo.rb',
        cmd: 'just demo-orchestrator',
        url: '/agent-patterns-text-pipelines/decks/orchestrator/'
      },
      {
        kicker: 'CLAIM VERIFICATION',
        top: 'Trust nothing.',
        sub: 'Verify every claim.',
        desc: 'Checks generated outputs against primary-source chunks and schema invariants before any artifact reaches the user.',
        demo: 'component deck · demo: examples/verifier/demo.rb',
        cmd: 'just demo-verifier',
        url: '/agent-patterns-text-pipelines/decks/verifier/'
      },
      {
        kicker: 'PROVIDER ABSTRACTION',
        top: 'Swap models.',
        sub: 'Keep contracts fixed.',
        desc: 'Unified tool and LLM provider interface normalizing structured outputs, streaming, and error recovery across backends.',
        demo: 'component deck · demo: examples/provider/demo.rb',
        cmd: 'just demo-provider',
        url: '/agent-patterns-text-pipelines/decks/provider-interface/'
      }
    ];

    var current = 0;
    function renderSlide(idx) {
      current = (idx + SLIDES.length) % SLIDES.length;
      var s = SLIDES[current];
      document.querySelector('[data-ap-counter]').textContent = 'Slide 0' + (current + 1) + ' / 0' + SLIDES.length;
      document.querySelector('[data-ap-kicker]').textContent = s.kicker;
      document.querySelector('[data-ap-h-top]').textContent = s.top;
      document.querySelector('[data-ap-h-sub]').textContent = s.sub;
      document.querySelector('[data-ap-desc]').textContent = s.desc;
      document.querySelector('[data-ap-demo]').textContent = s.demo;
      document.querySelector('[data-ap-cmd]').textContent = s.cmd;
      document.querySelector('[data-ap-link]').setAttribute('href', s.url);
      document.querySelectorAll('[data-ap-idx]').forEach(function (btn) {
        if (Number(btn.getAttribute('data-ap-idx')) === current) {
          btn.setAttribute('aria-current', 'step');
        } else {
          btn.removeAttribute('aria-current');
        }
      });
    }

    document.querySelectorAll('[data-ap-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () { renderSlide(Number(btn.getAttribute('data-ap-idx'))); });
    });
    document.querySelector('[data-ap-prev]').addEventListener('click', function () { renderSlide(current - 1); });
    document.querySelector('[data-ap-next]').addEventListener('click', function () { renderSlide(current + 1); });

    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-ap-tab]'));
    function activateTab(tab) {
      var target = tab.getAttribute('data-ap-tab');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      document.querySelectorAll('[data-ap-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-ap-panel') !== target;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.tabIndex = i === 0 ? 0 : -1;
      tab.addEventListener('click', function () { activateTab(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activateTab(next);
          next.focus();
        }
      });
    });
  })();
</script>
