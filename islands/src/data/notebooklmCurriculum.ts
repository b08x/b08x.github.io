export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export interface CBTModule {
  id: string;
  number: string;
  title: string;
  duration: string;
  objectives: string[];
  summary: string;
  keyPoints: { label: string; detail: string }[];
  quiz: QuizQuestion;
}

export const CBT_MODULES: CBTModule[] = [
  {
    id: 'router',
    number: '01',
    title: '4-Mode Chat Router & Budget Ceilings',
    duration: '4 min',
    objectives: [
      'Distinguish between the 10,000-char Configure Chat ceiling and the 4,700-char Audio Safe ceiling.',
      'Trace how <template_config> and <system_directive> route prompts into Q&A, /audio, /comic, or /immersive.',
    ],
    summary:
      'NotebookLM enforces strict character budgets per surface. A single Configure Chat custom prompt (up to 10,000 chars) acts as a 4-mode router, while Audio Overview custom instructions are hard-truncated at 5,000 chars—requiring a 4,700-char safe ceiling (leaving a 300-char buffer for closing XML tags).',
    keyPoints: [
      { label: 'Mode 1 · Interactive Chat', detail: 'Default Q&A path; 4x > LEM/SEM blocks + 2-column comparison table.' },
      { label: 'Mode 2 · Audio Compiler (/audio)', detail: 'Single XML block <= 4,700 chars for dual-host audio synthesis.' },
      { label: 'Mode 3 · Comic Compiler (/comic)', detail: 'Nano Banana 3-brief, 6–8 panel visual script.' },
      { label: 'Mode 4 · Immersive (/immersive)', detail: '<= 4,700 chars; Lem/Sem + Guest roles.' },
    ],
    quiz: {
      id: 'q1',
      prompt: 'Why is the Audio Overview custom prompt targeted at 4,700 characters instead of 5,000?',
      options: [
        'NotebookLM strips all XML tags above 4,700 characters.',
        'It preserves a 300-character safety buffer for closing XML tags before the 5,000-char hard truncation.',
        'The Core Chassis always consumes 5,000 characters on its own.',
      ],
      correctIndex: 1,
      rationale:
        'Audio Overview hard-truncates at 5,000 characters; keeping the assembled cartridge at <= 4,700 chars prevents broken closing XML tags.',
    },
  },
  {
    id: 'steering',
    number: '02',
    title: 'RLHF Override & Dual-Host Friction Matrix',
    duration: '5 min',
    objectives: [
      'Explain why standard upbeat Deep Dive instructions fail on technical audits.',
      'Apply the 3 structural constraints: Productive Friction, Operational Negation, and Two-Phase Naming.',
    ],
    summary:
      'NotebookLM wraps Audio Overview prompts in an RLHF prior favoring enthusiastic agreement. To force diagnostic friction, the Core Chassis assigns Lem (intake-blocking reflex, insurance exclusions) against Sem (anti-closure reflex, retention funneling) and bans agreement filler.',
    keyPoints: [
      { label: 'Productive Friction', detail: 'Lem checks prerequisites, ownership, and commit SHAs; Sem unpacks SDK wrappers and shortcut claims.' },
      { label: 'Operational Negation', detail: 'Bans "Right", "Exactly", "Great insight", and optimistic wrap-ups.' },
      { label: 'Two-Phase Naming', detail: 'Turns 1–2 unpack "Large/Small Language Model"; Turns 3+ lock to "Lem" and "Sem" every 2–3 exchanges.' },
    ],
    quiz: {
      id: 'q2',
      prompt: 'What happens in Turns 1–2 under the Two-Phase Naming Protocol?',
      options: [
        'Hosts are referred to only as "Host A" and "Host B".',
        'Hosts casually unpack "Large Language Model" to "Lem" and "Small Language Model" to "Sem" before locking to short names in Turn 3+.',
        'All names are omitted to save character budget.',
      ],
      correctIndex: 1,
      rationale:
        'Turns 1–2 establish the Lem/Sem persona origin naturally; Turn 3+ switches exclusively to "Lem" and "Sem" for TTS scannability.',
    },
  },
  {
    id: 'cartridges',
    number: '03',
    title: 'Core Chassis & Swappable Angle Cartridges',
    duration: '5 min',
    objectives: [
      'Calculate the remaining character budget after loading the ~2,345-char Core Chassis.',
      'Select an <episode_angle> cartridge and optional <episode_modulator> for a target audit scenario.',
    ],
    summary:
      'The Core Chassis (~2,345 chars) stays constant across runs, reserving up to 2,355 chars for a swappable <episode_angle> cartridge (such as Customer Fork Drift or Hostile Procurement Audit) plus an optional modulator.',
    keyPoints: [
      { label: 'fde_fork_drift (917 chars)', detail: 'Forward Deployed Engineering audit separating upstream defects from customer-site forks.' },
      { label: 'hostile_procurement (864 chars)', detail: 'Vendor claims vs. actual architectural boundaries and SLA gaps.' },
      { label: 'pagerduty_outage (844 chars)', detail: '3:00 AM incident post-mortem separating root cause from monitoring theater.' },
    ],
    quiz: {
      id: 'q3',
      prompt: 'With a 2,345-char Core Chassis and a 4,700-char safe ceiling, how much budget remains for the angle cartridge and modulator?',
      options: [
        'Up to 2,355 characters',
        'Up to 5,000 characters',
        'Up to 1,000 characters',
      ],
      correctIndex: 0,
      rationale: '4,700 (safe ceiling) - 2,345 (Core Chassis) = 2,355 characters available for swappable cartridges.',
    },
  },
  {
    id: 'lab',
    number: '04',
    title: 'Live Budget Compiler Lab',
    duration: '6 min',
    objectives: [
      'Assemble a valid XML cartridge with Core Chassis, Episode Angle, and Modulator.',
      'Verify the final character count stays within the 4,700-char safe ceiling.',
    ],
    summary:
      'Use the interactive Budget Compiler below to combine the Core Chassis with an Episode Angle and Modulator, inspect the real-time character allocation, and copy the compiled XML.',
    keyPoints: [
      { label: 'Safe Zone (<= 4,700)', detail: 'Optimal for Audio Overview custom prompts with full closing-tag safety.' },
      { label: 'Warning Zone (4,701–5,000)', detail: 'Risk of truncation if closing XML tags are pushed past 5,000.' },
      { label: 'Overflow (> 5,000)', detail: 'Hard-truncated by NotebookLM; disable optional modulator or trim focus pillars.' },
    ],
    quiz: {
      id: 'q4',
      prompt: 'What should you do if a compiled Audio Overview cartridge reaches 5,120 characters?',
      options: [
        'Ship it anyway; NotebookLM auto-compresses XML.',
        'Remove the optional modulator or trim focus pillars until it is <= 4,700 chars.',
        'Switch the mode to /comic.',
      ],
      correctIndex: 1,
      rationale:
        'Above 5,000 chars, NotebookLM hard-truncates the prompt. Trimming optional sections brings it back under the 4,700-char safe ceiling.',
    },
  },
];

export const ANGLES = [
  {
    id: 'fde_fork_drift',
    label: '8. Customer Fork Drift & Field-Patch Audit',
    chars: 917,
    xml: `<episode_angle variant="fde_fork_drift">\n  Frame today's discussion as a late-night Forward Deployed Engineering audit separating reproducible upstream defects from bespoke customer-site forks. Lem checks version matrices, pinned commit SHAs, runtime permissions, and support-tier exclusions first. Sem unpacks custom Helm overlays and SDK wrappers that mask backend drift.\n</episode_angle>`,
  },
  {
    id: 'hostile_procurement',
    label: '1. Hostile Procurement Audit',
    chars: 864,
    xml: `<episode_angle variant="hostile_procurement">\n  Frame today's discussion as a skeptical enterprise procurement review. Lem audits contractual SLAs, data residency guarantees, and egress lock-in. Sem probes demo-ware abstractions and unverified compliance claims.\n</episode_angle>`,
  },
  {
    id: 'pagerduty_outage',
    label: '2. 3:00 AM PagerDuty Outage',
    chars: 844,
    xml: `<episode_angle variant="pagerduty_outage">\n  Frame today's discussion as a 3:00 AM incident triage. Lem demands reproduction steps, trace continuity, and rollback readiness. Sem exposes green-washed health checks and silent retry storms.\n</episode_angle>`,
  },
];

export const MODULATORS = [
  { id: 'none', label: 'None (Base Angle Only)', chars: 0, xml: '' },
  {
    id: 'reluctant_postmortem',
    label: 'Variant A: Reluctant Post-Mortem',
    chars: 514,
    xml: `<episode_modulator variant="reluctant_postmortem">\n  Maintain dry, reluctant post-mortem pacing; refuse premature root-cause closure until evidence is cited.\n</episode_modulator>`,
  },
  {
    id: 'deadpan_procurement',
    label: 'Variant B: Deadpan Procurement Audit',
    chars: 560,
    xml: `<episode_modulator variant="deadpan_procurement">\n  Adopt deadpan, clinical procurement scrutiny; treat every unpinned dependency as a liability.\n</episode_modulator>`,
  },
];

export const CORE_CHASSIS_XML = `<system_directive>\n  Generate a dry, laid-back, self-aware dual-host audio discussion of the attached sources. Keep an unhurried back-and-forth between Male host (Lem) and Female host (Sem). Ground every technical claim strictly in the attached sources; backstories shape voice and bias only, never factual evidence.\n</system_directive>\n<actor_state>\n  Lem (Male) checks prerequisites, ownership, and exclusions before treating any issue as valid. Sem (Female) unpacks wrappers, shortcuts, and optimistic claims.\n</actor_state>`;
export const CORE_CHASSIS_CHARS = 2345;
