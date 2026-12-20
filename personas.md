---
layout: notes
title: Agent personas
kicker: Personas
permalink: /about/personas/
lede: "Technical specs for the generative personas that author text here"
---
<style>
  .px-shell {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-6);
    align-items: start;
  }

  @media (min-width: 900px) {
    .px-shell { grid-template-columns: minmax(0, 1.55fr) minmax(280px, 380px); }
    .px-rail {
      position: sticky;
      top: calc(var(--header-h) + var(--space-4));
    }
  }

  .px-hd {
    padding-bottom: var(--space-5);
    margin-bottom: var(--space-5);
    border-bottom: var(--border-width) solid var(--border);
  }

  .px-kicker {
    display: block;
    margin-bottom: var(--space-2);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    font-weight: var(--weight-bold);
    letter-spacing: var(--tracking-widest);
    text-transform: uppercase;
    color: var(--rust);
  }

  .px-title {
    margin: 0 0 var(--space-2);
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    font-weight: var(--weight-bold);
    letter-spacing: var(--tracking-tighter);
    line-height: 1.08;
    color: var(--foreground);
  }

  .px-lede {
    margin: 0;
    font-family: var(--font-code);
    font-style: italic;
    font-size: var(--text-sm);
    color: var(--text-2);
  }

  .px-cards { display: flex; flex-direction: column; gap: var(--space-4); }

  .px-card {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
    padding: var(--space-5);
    background: var(--card);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-lg);
    text-decoration: none;
    color: var(--foreground);
    transition: border-color var(--transition-fast);
  }

  .px-card:hover,
  .px-card.is-active { border-color: var(--accent); }
  .px-card:hover .px-name { color: var(--accent); }

  .px-mono {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    background: var(--surface-2);
    border: var(--border-width) solid var(--border-2);
    border-radius: var(--radius-md);
    font-family: var(--font-code);
    font-size: var(--text-sm);
    font-weight: var(--weight-bold);
    color: var(--rust);
  }

  .px-card-body { flex: 1; min-width: 0; }

  .px-card-top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--space-2);
  }

  .px-name {
    margin: 0;
    font-family: var(--font-display);
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    color: var(--foreground);
  }

  .px-open {
    font-family: var(--font-code);
    font-size: var(--text-xs);
    color: var(--rust);
    white-space: nowrap;
  }

  .px-role {
    margin: 4px 0 var(--space-2);
    font-family: var(--font-code);
    font-size: var(--text-xs);
    color: var(--accent-hi);
  }

  .px-desc {
    margin: 0;
    font-size: var(--text-sm);
    line-height: var(--leading-normal);
    color: var(--text-2);
  }

  /* ── Right Rail ── */
  .px-rail { display: flex; flex-direction: column; gap: var(--space-4); min-width: 0; }

  .px-rcard {
    padding: var(--space-4) var(--space-5);
    background: var(--card);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-lg);
  }

  .px-rkicker {
    display: block;
    margin-bottom: var(--space-2);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    font-weight: var(--weight-bold);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--accent-hi);
  }

  .px-rcard h2 {
    margin: 0 0 var(--space-2);
    font-size: var(--text-md);
    font-weight: var(--weight-semibold);
    color: var(--foreground);
  }

  .px-rcard p {
    margin: 0;
    font-size: var(--text-xs);
    line-height: var(--leading-normal);
    color: var(--text-2);
  }

  .px-tabs { display: flex; flex-wrap: wrap; gap: var(--space-2); margin: var(--space-3) 0; }
  .px-tab {
    padding: 3px 9px;
    border-radius: var(--radius-sm);
    border: var(--border-width) solid var(--border-2);
    background: var(--surface);
    color: var(--text-2);
    font-family: var(--font-code);
    font-size: var(--text-2xs);
    cursor: pointer;
  }
  .px-tab[aria-selected="true"] {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--heading);
    font-weight: var(--weight-bold);
  }

  .px-svg-box {
    margin: var(--space-3) 0;
    padding: var(--space-3);
    background: var(--background);
    border: var(--border-width) solid var(--border);
    border-radius: var(--radius-md);
  }

  .px-links { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-3); }
  .px-link-btn {
    padding: 4px 10px;
    border: var(--border-width) solid var(--border-2);
    border-radius: var(--radius-sm);
    background: var(--surface);
    font-family: var(--font-code);
    font-size: var(--text-xs);
    color: var(--foreground);
    text-decoration: none;
  }
  .px-link-btn:hover { border-color: var(--accent); color: var(--accent); }
</style>

<div class="px-shell">
  <div>
    <header class="px-hd">
      <span class="px-kicker">{{ page.kicker }}</span>
      <h1 class="px-title">{{ page.title }}</h1>
      <p class="px-lede">{{ page.lede }}</p>
    </header>

    <div class="px-cards">
      {% for p in site.personas %}
      {% assign mono = p.monogram | default: p.title | slice: 0, 2 | upcase %}
      {% assign slug = p.path | split: '/' | last | replace: '.md', '' %}
      <a class="px-card{% if forloop.first %} is-active{% endif %}" href="{{ p.url | relative_url }}" data-px-slug="{{ slug }}">
        <span class="px-mono" aria-hidden="true">{{ mono }}</span>
        <div class="px-card-body">
          <div class="px-card-top">
            <h2 class="px-name">{{ p.title }}</h2>
            <span class="px-open">open profile →</span>
          </div>
          {% if p.role %}<p class="px-role">{{ p.role }}</p>{% endif %}
          {% if p.description %}<p class="px-desc">{{ p.description }}</p>{% endif %}
        </div>
      </a>
      {% endfor %}
    </div>
  </div>

  <aside class="px-rail" aria-label="Persona architecture context">
    <div class="px-rcard">
      <span class="px-rkicker">Note on Architecture</span>
      <h2>Personas in this context are treated as pipelines.</h2>
      <p>Each profile documents its ordered trait stack, hard constraints, allowed tools, and SFL metafunction tuning rather than treating prompts as black-box prose.</p>
    </div>

    <div class="px-rcard">
      <span class="px-rkicker" style="color: var(--rust);" data-px-wiring-kicker>Agent Wiring · Other Steve</span>
      <h2>Blast radius &amp; node wiring</h2>
      <div class="px-tabs" role="tablist" aria-label="Wiring view">
        <button type="button" role="tab" class="px-tab" aria-selected="true" data-px-tab="sink">Voice Sink</button>
        <button type="button" role="tab" class="px-tab" aria-selected="false" data-px-tab="sfl">SFL &amp; Constraints</button>
      </div>
      <div class="px-svg-box">
        <svg viewBox="0 0 300 140" width="100%" aria-label="Persona node wiring diagram">
          <g stroke="var(--accent)" stroke-width="1.4" fill="none" opacity="0.85">
            <path d="M58 24 L145 55" />
            <path d="M58 55 L145 55" />
            <path d="M58 86 L145 55" />
            <path d="M58 116 L58 86" />
            <path d="M145 55 L220 70" />
            <path d="M220 70 L270 70" />
          </g>
          <path d="M145 112 L220 70" stroke="var(--rust)" stroke-width="1.4" fill="none" />
          <circle cx="58" cy="24" r="3.5" fill="var(--muted)" />
          <circle cx="58" cy="55" r="3.5" fill="var(--muted)" />
          <circle cx="58" cy="86" r="3.5" fill="var(--muted)" />
          <circle cx="58" cy="116" r="3.5" fill="var(--muted)" />
          <circle cx="145" cy="55" r="6" fill="var(--accent-hi)" />
          <circle cx="145" cy="112" r="4" fill="var(--rust)" />
          <circle cx="220" cy="70" r="5" fill="var(--accent)" />
          <circle cx="270" cy="70" r="3.5" fill="var(--muted)" />
          <g fill="var(--text-2)" font-family="Space Mono, monospace" font-size="8">
            <text x="16" y="15" data-px-n="n1">cognitive-posture</text>
            <text x="24" y="47" data-px-n="n2">humor-type</text>
            <text x="12" y="79" data-px-n="n3">warmth-signature</text>
            <text x="10" y="132" data-px-n="n4">terminology-behavior</text>
            <text x="122" y="42" fill="var(--foreground)" data-px-n="sink">voice-register</text>
            <text x="108" y="126" data-px-n="const">prohibitions + sfl-*</text>
            <text x="195" y="56" fill="var(--foreground)" data-px-n="agent">other-steve-arch</text>
            <text x="248" y="84" data-px-n="out">user-intro</text>
          </g>
        </svg>
      </div>
      <p data-px-caption="sink" data-px-cap-sink>
        For Other Steve: <code>voice-register</code> is the sink — shaped by <code>cognitive-posture</code>, fed by <code>humor-type</code>, modulated by <code>warmth-signature</code> — while SFL config nodes configure <code>other-steve-arch</code>.
      </p>
      <p data-px-caption="sfl" data-px-cap-sfl hidden>
        Constraint nodes (<code>ai-vocab-prohibitions</code>, <code>structural-prohibitions</code>) and SFL register nodes (<code>sfl-field</code>, <code>sfl-tenor</code>, <code>sfl-mode</code>) bind unilaterally.
      </p>
    </div>

    <div class="px-rcard">
      <h2>Elsewhere</h2>
      <p>The rest of the site, for context on what these profiles document.</p>
      <div class="px-links">
        <a class="px-link-btn" href="/">notebook</a>
        <a class="px-link-btn" href="/projects/">projects</a>
        <a class="px-link-btn" href="/about/">about</a>
      </div>
    </div>
  </aside>
</div>

<script>
  (function () {
    var WIRING = {
      'other-steve-arch': {
        kicker: 'Agent Wiring · Other Steve',
        n1: 'cognitive-posture',
        n2: 'humor-type',
        n3: 'warmth-signature',
        n4: 'terminology-behavior',
        sink: 'voice-register',
        const: 'prohibitions + sfl-*',
        agent: 'other-steve-arch',
        out: 'user-intro',
        capSink: 'For Other Steve: voice-register is the sink — shaped by cognitive-posture, fed by humor-type, modulated by warmth-signature — while SFL config nodes configure other-steve-arch.',
        capSfl: 'Constraint nodes (ai-vocab-prohibitions, structural-prohibitions) and SFL register nodes (sfl-field, sfl-tenor, sfl-mode) bind unilaterally.'
      },
      'ruth': {
        kicker: 'Agent Wiring · R.U.T.H',
        n1: 'ruth-codebase-scout',
        n2: 'ruth-qmd-scout',
        n3: 'sfl-docs-workflow',
        n4: 'terminology-audit',
        sink: 'ruth-voice',
        const: 'allow + session gates',
        agent: 'ruth',
        out: 'verified-docs',
        capSink: 'For R.U.T.H: ruth-voice is fed by codebase and QMD scout subagents, delegating all edits to sfl-docs-workflow before emitting verified documentation.',
        capSfl: 'Safety gates (destructive), session logging (prefix ruth), and explicit tool policies (read always, write/edit ask) constrain execution.'
      },
      'steve': {
        kicker: 'Agent Wiring · S.T.E.V.E.',
        n1: 'assumptions',
        n2: 'connections',
        n3: 'contradictions',
        n4: 'tribal-knowledge',
        sink: 'sfl-translation',
        const: 'eval-vector-gates',
        agent: 'steve',
        out: 'guidance',
        capSink: 'For S.T.E.V.E.: sfl-translation synthesizes challenged assumptions, unexpected connections, and exposed contradictions into practical guidance.',
        capSfl: 'Semantic Translation & Evaluation Vector Engine nodes enforce evidence-backed critique before emitting guidance.'
      }
    };

    function selectPersona(slug) {
      var data = WIRING[slug] || WIRING['other-steve-arch'];
      document.querySelectorAll('[data-px-slug]').forEach(function (card) {
        if (card.getAttribute('data-px-slug') === slug) card.classList.add('is-active');
        else card.classList.remove('is-active');
      });
      var kicker = document.querySelector('[data-px-wiring-kicker]');
      if (kicker) kicker.textContent = data.kicker;
      ['n1', 'n2', 'n3', 'n4', 'sink', 'const', 'agent', 'out'].forEach(function (k) {
        var el = document.querySelector('[data-px-n="' + k + '"]');
        if (el) el.textContent = data[k];
      });
      var capSink = document.querySelector('[data-px-cap-sink]');
      var capSfl = document.querySelector('[data-px-cap-sfl]');
      if (capSink) capSink.textContent = data.capSink;
      if (capSfl) capSfl.textContent = data.capSfl;
    }

    document.querySelectorAll('[data-px-slug]').forEach(function (card) {
      var slug = card.getAttribute('data-px-slug');
      card.addEventListener('mouseenter', function () { selectPersona(slug); });
      card.addEventListener('focus', function () { selectPersona(slug); });
    });

    document.querySelectorAll('[data-px-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-px-tab');
        document.querySelectorAll('[data-px-tab]').forEach(function (t) {
          t.setAttribute('aria-selected', String(t.getAttribute('data-px-tab') === target));
        });
        document.querySelectorAll('[data-px-caption]').forEach(function (c) {
          c.hidden = c.getAttribute('data-px-caption') !== target;
        });
      });
    });
  })();
</script>
