---
permalink: /agent-patterns-text-pipelines/
title: "Agent Patterns & Text Pipelines"
description: "A practical guide to designing LLM agent systems and processing files and text for them — 14 pipeline components across two tracks, each with a concept primer, pattern/tradeoffs, runnable Ruby demo, and agent digest."
status: "Active"
timeframe: "2026"
tags: [ruby, agents, rag, text-processing]
links:
  - label: "github.com/b08x/rb-nlp-docs"
    url: "https://github.com/b08x/rb-nlp-docs"
---

## Problem

<div class="v-tabs" role="tablist" aria-label="Guide sections">
  <button type="button" role="tab" aria-selected="true" aria-controls="v-panel-overview" id="v-tab-overview" data-v-tab="overview">Overview &amp; Tracks</button>
  <button type="button" role="tab" aria-selected="false" aria-controls="v-panel-spine" id="v-tab-spine" data-v-tab="spine">14-Component Spine</button>
  <button type="button" role="tab" aria-selected="false" aria-controls="v-panel-decks" id="v-tab-decks" data-v-tab="decks">Slide Decks</button>
</div>

<div id="v-panel-overview" role="tabpanel" aria-labelledby="v-tab-overview" data-v-panel="overview">
  <p>Designing LLM agent systems means stitching together a lot of interlocking pieces: ingestion, segmentation, embedding, retrieval, orchestration, verification, tool interfaces, lineage, and quality gates. This guide is a practical, component-by-component walkthrough with runnable demos.</p>
  <ul>
    <li><strong>Agent Patterns:</strong> Orchestration, routing, verification, blueprint-first generation, quality gates, command-driven workflows.</li>
    <li><strong>Text Processing:</strong> Ingestion, segmentation, normalization, annotation, embedding, retrieval, lineage.</li>
  </ul>
</div>

<div id="v-panel-spine" role="tabpanel" aria-labelledby="v-tab-spine" data-v-panel="spine" hidden>
  <p><strong>Core (1–7):</strong> Ingester, Segmenter / Chunker, Embedder + vector store, Retriever + Reranker, Orchestrator, Verifier, Tool / LLM provider interface.</p>
  <p><strong>Supporting (8–14):</strong> Normalizer, Annotator, Lineage / State store, Evaluator, Router, Blueprint library, Quality gate.</p>
</div>

<div id="v-panel-decks" role="tabpanel" aria-labelledby="v-tab-decks" data-v-panel="decks" hidden>
  <ul>
    <li><a href="/agent-patterns-text-pipelines/decks/ingester/">Ingester</a> · <a href="/agent-patterns-text-pipelines/decks/segmenter/">Segmenter</a> · <a href="/agent-patterns-text-pipelines/decks/embedder-store/">Embedder + Vector Store</a></li>
    <li><a href="/agent-patterns-text-pipelines/decks/retriever-reranker/">Retriever + Reranker</a> · <a href="/agent-patterns-text-pipelines/decks/orchestrator/">Orchestrator</a> · <a href="/agent-patterns-text-pipelines/decks/verifier/">Verifier</a> · <a href="/agent-patterns-text-pipelines/decks/provider-interface/">Provider Interface</a></li>
    <li><a href="/agent-patterns-text-pipelines/decks/nlp-pipeline-architecture/">NLP Pipeline Architecture</a> · <a href="/agent-patterns-text-pipelines/decks/data-flow-architecture/">Data Flow</a> · <a href="/agent-patterns-text-pipelines/decks/segmentation-architecture/">Segmentation</a> · <a href="/agent-patterns-text-pipelines/decks/chunking-algorithms/">Chunking Algorithms</a> · <a href="/agent-patterns-text-pipelines/decks/llm-routing-architecture/">Multi-Provider Routing</a></li>
  </ul>
</div>

<style>
  .v-tabs { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-4); border-bottom: var(--border-width) solid var(--border); padding-bottom: var(--space-2); }
  .v-tabs button { font-family: var(--font-code); font-size: var(--text-xs); padding: var(--space-2) var(--space-3); border: var(--border-width) solid var(--border-2); border-radius: var(--radius-sm); background: var(--surface); color: var(--text-2); cursor: pointer; }
  .v-tabs button[aria-selected="true"] { border-color: var(--accent); background: var(--accent-soft); color: var(--heading); font-weight: var(--weight-bold); }
</style>

<script>
  document.querySelectorAll('[data-v-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-v-tab');
      document.querySelectorAll('[data-v-tab]').forEach(function (t) {
        t.setAttribute('aria-selected', String(t.getAttribute('data-v-tab') === target));
      });
      document.querySelectorAll('[data-v-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-v-panel') !== target;
      });
    });
  });
</script>

## Approach

The guide is built from one spine of 14 pipeline components, shared across two tracks. Every component has a concept primer, a pattern and tradeoffs section, a runnable Ruby demo, a "when not to use it" note, public references, and a compact agent digest.

### Reading paths

- **Newcomer.** Start with a track overview, then read the core components in order. Run the demos to see each stage's output.
  - Text Processing track → Ingester → Segmenter → Embedder + vector store → Retriever + Reranker.
- **Practitioner.** Jump to the pattern you need and read its tradeoffs and "when not to use it" notes. Use the deep dives and slide decks for tuning.
  - Agent Patterns track → Orchestrator → Verifier → Tool / LLM provider interface.
- **Agent (digest) reader.** Every component page ends with an `Agent digest`: a YAML frontmatter block with `name`, `purpose`, `inputs`, `outputs`, and `failure_modes`. Parse those blocks to get the whole spine in a few hundred tokens; follow the page link only when you need detail.

### The two tracks

| Track | Focus |
|-------|-------|
| Agent Patterns | Orchestration, routing, verification, blueprint-first generation, quality gates, command-driven workflows. |
| Text Processing | Ingestion, segmentation, normalization, annotation, embedding, retrieval, lineage. |

### The component spine (14 components)

Core components (read these first):

1. Ingester
2. Segmenter / Chunker
3. Embedder + vector store
4. Retriever + Reranker
5. Orchestrator
6. Verifier
7. Tool / LLM provider interface

Supporting components:

8. Normalizer
9. Annotator
10. Lineage / State store
11. Evaluator
12. Router
13. Blueprint library
14. Quality gate

## Slide decks

Use the arrow keys or tap either side of a slide to move through a deck. Home and End jump to the first and last slides.

### Core components

- [Ingester](/agent-patterns-text-pipelines/decks/ingester/)
- [Segmenter / Chunker](/agent-patterns-text-pipelines/decks/segmenter/)
- [Embedder + Vector Store](/agent-patterns-text-pipelines/decks/embedder-store/)
- [Retriever + Reranker](/agent-patterns-text-pipelines/decks/retriever-reranker/)
- [Orchestrator](/agent-patterns-text-pipelines/decks/orchestrator/)
- [Verifier](/agent-patterns-text-pipelines/decks/verifier/)
- [Tool / LLM Provider Interface](/agent-patterns-text-pipelines/decks/provider-interface/)

### Architecture and algorithms

- [NLP Pipeline Architecture](/agent-patterns-text-pipelines/decks/nlp-pipeline-architecture/)
- [Data Flow and State Management](/agent-patterns-text-pipelines/decks/data-flow-architecture/)
- [Segmentation and Chunking Architecture](/agent-patterns-text-pipelines/decks/segmentation-architecture/)
- [Chunking Algorithms Deep Dive](/agent-patterns-text-pipelines/decks/chunking-algorithms/)
- [Multi-Provider LLM Routing](/agent-patterns-text-pipelines/decks/llm-routing-architecture/)

### Diagrams

Standalone HTML diagrams for the agent patterns:

- Layered execution model: four layers from survey to audit.
- Hub-and-spoke orchestration: an orchestrator coordinating researcher, builder, auditor, and tester agents.
- Command-driven workflows: named commands mapped to multi-step workflows.
- Blueprint-first generation: search for a vetted blueprint before generating.
- Source-of-truth verification: layered lookups with fallbacks to avoid hallucinated APIs.
- RAG pipeline: ingest, segment, embed, store, retrieve.

## Running the demos

> Run demos and tests in the container only. Never run them on the host workstation.

All demos run on a Compose stack (Postgres with pgvector, Ruby with ruby-spacy and informers) defined in `examples/compose.yml`. Each component has a `just demo-<component>` target in `examples/justfile`; the recipes wrap `podman compose run`, so they execute inside the container.

LLM calls go through a provider interface. **Replay mode** is the default: deterministic, offline, using recorded fixtures. **Live mode** is opt-in (`PROVIDER=live`) and needs `OPENROUTER_API_KEY`; set `PROVIDER_RECORD=1` to re-record fixtures.

## Maintenance

`ruby scripts/check_guide.rb` runs static checks (page structure, digests, links, demo coverage). It only reads files and is safe on the host.

## Media

Audio overviews and screencasts coming soon — placeholder slot reserved.
