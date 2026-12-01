import type { Project } from '../types/project';

/**
 * Centralized project catalog for MikePetrus.com.
 * Edit entries here—including media paths, video IDs, tech tags, and README excerpts—
 * without modifying any React components.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'ashes',
    title: 'Ashes',
    tagline: 'Decoupled ATB & Spatial Turn-Based RPG Combat Engine (C# / Unity)',
    category: 'Gameplay Systems & Architecture',
    featured: true,
    spotlightRank: 'primary',
    status: 'v0.0.1 Playable Prototype',
    summary:
      'A playable turn-based RPG battle prototype combining an Active Time Battle (ATB) clock with gridless spatial positioning. Engineered with Domain-Driven Design to isolate pure C# gameplay simulation from Unity presentation for deterministic, headless execution.',
    overviewParagraphs: [
      'Ashes separates core RPG combat rules from Unity MonoBehaviours through a four-layer pipeline: a pure C# Simulation Layer, a non-mutating Preview State Machine, an Adapter & Event Bus layer, and a reactive Unity Presentation Layer. A composition-root bootstrapper injects engine-backed interfaces (IPathfinder, ILineOfSightChecker, IMapValidator) so the simulation core runs headlessly with zero UnityEngine dependencies.',
      'Combat uses an ATB clock driving multi-step commands composed of MoveStep, AbilityStep, and WaitStep actions. Before mutating game state, player intent flows through PlayerTurnController and TargetingUtility to preview NavMesh paths, translucent future-position "ghost" meshes, Pursuit Mode auto-approaches, and URP Decal blast zones.',
      'To keep gridless positioning deterministic without heavy runtime mesh carving, PositionSystem manages lightweight dictionary-based NavMesh space reservations—claiming destinations as commands enter BattleActionQueue and releasing them cleanly on MoveCompletedEvent.',
      'To iterate on encounters without hardcoding setups in BattleTestBootstrapper or launching an overworld, BattleScenarioTester provides a custom Unity Editor sandbox. It renders a 1:1 BattleArena blueprint in the Scene view via Unity Gizmos (arena boundaries, spawn vectors, and formation projections), supports seeded randomization for reproducible encounter permutations at runtime, and allows overriding unit stats and turn orders to validate combat math and pacing directly.',
    ],
    highlights: [
      'Pure C# headless-capable BattleSimulation injected via Domain interfaces (zero UnityEngine coupling)',
      'Non-mutating preview state machine with ghost position projections, NavMesh path splines, and Pursuit Mode routing',
      'Data-driven effect pipeline evaluating semantic action intent (Help vs. Harm) plus ATB-synced status lifecycles',
      'Reactive MVP UI, URP Decal Shader Graph targeting zones, and dictionary-based spatial reservation cleanup',
      'Custom BattleScenarioTester Unity Editor sandbox with 1:1 Gizmo arena blueprints, seeded encounter permutations, and live stat/turn-order overrides',
    ],
    techTags: ['C#', 'Unity3D', 'Domain-Driven Design', 'URP Decals', 'NavMesh'],
    techBreakdown: [
      {
        category: 'Core Domain (Pure C#)',
        items: [
          'BattleSimulation & ATB BattleClock',
          'BattleActionQueue & BattleCommandExecutor',
          'Modular Ability & StatusEffect Pipelines',
          'Dictionary-Based PositionSystem Reservations',
        ],
      },
      {
        category: 'Preview & Adapters',
        items: [
          'PlayerTurnController State Machine',
          'TargetingUtility (Single, AoE, Cone, Free Aim)',
          'BattleEventBus & VectorAdapter (SimVector3)',
          'NavMeshPathfinder & UnityLineOfSightAdapter',
        ],
      },
      {
        category: 'Presentation & Tooling',
        items: [
          'Unity URP Decal Projectors & Shader Graph',
          'MVP UI Presenters & Pooled Status Icons',
          'World-Space Radial ATB Panels & FCT',
          'BattleScenarioTester (Unity Gizmo Arena Blueprints & Seeded Sandbox)',
        ],
      },
    ],
    repoUrl: 'https://github.com/Mike-Petrus/Ashes',
    links: [
      {
        label: 'View on GitHub',
        url: 'https://github.com/Mike-Petrus/Ashes',
        kind: 'github',
      },
    ],
    video: {
      title: 'Ashes (v0.0.1) — Battle Tester Showcase',
      localSrc: '/media/ashes/Ashes-BattleTester.mp4',
      placeholderNote:
        'Video slot ready: record a short combat clip and set `video.youtubeId` or `video.localSrc` (e.g., `/media/ashes/combat-demo.mp4`) in `src/data/projects.ts`.',
      aspectRatio: '16/9',
    },
    gallery: [
      {
        id: 'ashes-command',
        alt: 'Ashes multi-step player command entry and targeting demo',
        caption: 'Two-step ATB command construction (Move + Action / Action + Move) queued into BattleActionQueue.',
        src: 'https://github.com/user-attachments/assets/d8f40303-e62a-4b51-b0da-b540374ed2b1',
        placeholderLabel: 'Player Command Entry',
        suggestedPath: '/media/ashes/command-demo.gif',
      },
      {
        id: 'ashes-ghost-preview',
        alt: 'Ashes translucent ghost position preview',
        caption: 'Cloned translucent ghost mesh projecting future position so subsequent line-of-sight and AoE math originates from the destination.',
        src: 'https://github.com/user-attachments/assets/70f94dfc-7df8-453a-8114-d3563d815f15',
        placeholderLabel: 'Ghost Preview',
        suggestedPath: '/media/ashes/ghost-preview.gif',
      },
      {
        id: 'ashes-pursuit-mode',
        alt: 'Ashes Pursuit Mode dynamic approach and attack with implicit movement',
        caption: 'Dynamic Pursuit Mode routing that calculates the path into range of a moving target, reserves the space, and executes the approach automatically.',
        src: 'https://github.com/user-attachments/assets/e61a764f-8e64-44a9-94fd-b2b4eea683b5',
        placeholderLabel: 'Pursuit Mode',
        suggestedPath: '/media/ashes/pursuit-mode.gif',
      },
      {
        id: 'ashes-aoe-decals',
        alt: 'Ashes URP Decal Projectors for AoE targeting',
        caption: 'URP Decal Shader Graph projecting AoE blast zones onto arena geometry with Help vs. Harm alignment highlights.',
        src: 'https://github.com/user-attachments/assets/89c26705-cd47-4d19-878a-3edbbec12c15',
        placeholderLabel: 'URP AoE Decals',
        suggestedPath: '/media/ashes/aoe-decals.gif',
      },
      {
        id: 'ashes-directional-targeting',
        alt: 'Ashes URP Decal Projectors for directional cone targeting',
        caption: 'URP Decal Projectors rendering directional cone targeting zones across arena geometry.',
        src: 'https://github.com/user-attachments/assets/2adee5c3-f5fb-43c5-b012-1a8e64aec817',
        placeholderLabel: 'Directional Targeting',
        suggestedPath: '/media/ashes/directional-targeting.gif',
      },
    ],
    readmeMarkdown: `# Ashes (v0.0.1 — Playable Prototype)

A prototype battle system for a turn-based RPG combining an **Active Time Battle (ATB)** clock with gridless spatial positioning. Built with **Domain-Driven Design** to separate pure C# gameplay simulation from Unity presentation.

## Four-Layer Architecture
\`\`\`mermaid
flowchart TB
 subgraph Presentation["Layer 4: Presentation & UI"]
        UI["BattleUIManager"]
        WorldUI["BattleWorldUIManager"]
        VFX["BattleVFXManager"]
  end
 subgraph Adapters["Layer 3: The Adapter Layer"]
        InputAdapter["BattleInputManager"]
        NavAdapter["NavMeshPathfinder"]
        LOSAdapter["UnityLineOfSightAdapter"]
  end
 subgraph Preview["Layer 2: Input & Preview"]
        State["PlayerTurnController"]
        TargetUtil["TargetingUtility"]
  end
 subgraph Domain["Layer 1: Core Domain Simulation"]
        Queue["BattleActionQueue"]
        Sim["BattleSimulation"]
        Pos["PositionSystem"]
        Ability["AbilitySystem"]
        Status["StatusEffectSystem"]
        Executor["BattleCommandExecutor"]
  end
    InputAdapter -- Raw Stick Input --> State
    State -- Targeting Queries --> TargetUtil
    TargetUtil -- Request Waypoints --> NavAdapter
    TargetUtil -- Physics Raycasts --> LOSAdapter
    State -- Submit Command --> Queue
    Sim -. Simulation Events .-> EventBus(("BattleEventBus"))
    TargetUtil -. Preview Events .-> EventBus
    Pos -. Pos/Move Events .-> EventBus
    EventBus -. Listen .-> UI & WorldUI & VFX
    Queue --> Executor
    Sim -- Dequeue --> Queue
    Executor --> Pos & Ability
    Ability -.-> Status
    Status -. Status Events .-> EventBus

     UI:::unity
     WorldUI:::unity
     VFX:::unity
     InputAdapter:::adapter
     NavAdapter:::adapter
     LOSAdapter:::adapter
     State:::domain
     TargetUtil:::domain
     Queue:::domain
     Sim:::domain
     Pos:::domain
     Ability:::domain
     Status:::domain
     Executor:::domain
     EventBus:::bus
    classDef unity fill:#2d3436,stroke:#00b894,stroke-width:2px,color:#fff
    classDef adapter fill:#636e72,stroke:#0984e3,stroke-width:2px,color:#fff
    classDef domain fill:#dfe6e9,stroke:#2d3436,stroke-width:2px,color:#000
    classDef bus fill:#ffeaa7,stroke:#d63031,stroke-width:3px,color:#000
\`\`\`

## Key Implemented Systems
- **Headless Simulation Core:** Written in pure C# with zero \`UnityEngine\` dependencies; engine capabilities are injected at startup via \`BattleTestBootstrapper\`.
- **Two-Step ATB Commands:** Actors compose \`MoveStep\`, \`AbilityStep\`, and \`WaitStep\` sequences packaged by \`BattleCommandBuilder\`.
- **Tactical Previews:** Real-time NavMesh path splines, translucent future-position **Ghost Previews**, **Pursuit Mode** auto-approaches, and **URP Decal Projectors** for Single, AoE, Free Aim, and Directional Cone targeting.
- **Spatial Reservation Lifecycle:** \`PositionSystem\` reserves NavMesh destinations upon command queuing and releases them automatically via \`MoveCompletedEvent\`.
- **BattleScenarioTester Editor Sandbox:** Custom Unity Editor tool that renders a 1:1 \`BattleArena\` blueprint with Gizmos (boundaries, spawn vectors, formations), injects seeded encounter permutations into \`BattleTestBootstrapper\`, and supports unit stat and turn-order overrides for deterministic combat testing.

![Player Command Entry](https://github.com/user-attachments/assets/d8f40303-e62a-4b51-b0da-b540374ed2b1)

![Ghost Preview](https://github.com/user-attachments/assets/70f94dfc-7df8-453a-8114-d3563d815f15)

![AoE Targeting Decals](https://github.com/user-attachments/assets/89c26705-cd47-4d19-878a-3edbbec12c15)

## Next Milestones
- **Phase 11:** Rigged 3D assets, two-way \`PlayAnimationEvent\` / \`AnimationImpactEvent\` synchronization, stylized path splines, and ATB refund auditing.
- **Phase 12:** Multi-pass armor & elemental reaction pipeline, intercept/counter reactions, field auras, and scoring-based Utility AI.`,
  },
  {
    id: 'cpp-3d-software-renderer',
    title: 'CPU Renderer (C++)',
    tagline: 'Cross-Platform 3D Software Rasterizer Built From Scratch in C++ & SDL3',
    category: 'Graphics Programming & Low-Level Systems',
    featured: true,
    spotlightRank: 'secondary',
    status: 'Phase 7 Complete — Per-Pixel Lighting & Shading',
    summary:
      'A cross-platform 3D software renderer written from scratch in C++ using SDL3 strictly for windowing and framebuffer presentation. Implements the full CPU graphics pipeline through Phase 7—including barycentric rasterization, Z-buffering, and per-pixel Lambert & Blinn-Phong lighting.',
    overviewParagraphs: [
      'Designed as a phased graphics engineering project targeting Windows and Linux via CMake, this renderer implements the core 3D pipeline on the CPU without OpenGL, Direct3D, or Vulkan draw calls.',
      'Through Phase 7, the engine implements a manual pixel framebuffer presented to an SDL3 texture, Bresenham line and 2D triangle rasterization, custom Vec2/Vec3/Vec4 and Mat4 linear algebra, full Model-View-Projection transforms with perspective divide, barycentric triangle fill, back-face culling, Z-buffer depth testing, and per-pixel Lambert diffuse and Blinn-Phong specular lighting.',
      'The codebase is modularized into platform, math, scene, and renderer layers so upcoming milestones—multi-cube scenes with materials and camera controls (Phase 8), an OpenGL shader backend (Milestone 2), and .obj mesh loading (Milestone 3)—slot in without rewriting scene abstractions.',
    ],
    highlights: [
      'Manual CPU framebuffer and Z-buffer blitted through SDL3 with zero GPU graphics APIs',
      'Custom C++ math library (Vec2, Vec3, Vec4, Mat4) and full Model -> View -> Projection -> Screen pipeline',
      'Phase 7 per-pixel CPU lighting with surface normals, Lambert diffuse, and Blinn-Phong specular shading',
      'Barycentric triangle rasterizer supporting back-face culling and Z-buffer depth sorting',
    ],
    techTags: ['C++', 'SDL3', 'CMake', '3D Math', 'Software Rasterization'],
    techBreakdown: [
      {
        category: 'Language & Build',
        items: ['C++ (MSVC / GCC / Clang)', 'SDL3 (Window, Events, Texture Blit)', 'CMake (Windows & Linux)'],
      },
      {
        category: 'Implemented (Phases 1–7)',
        items: [
          'CPU Framebuffer & Depth Buffer',
          'Custom Vec2/3/4 & Mat4 Math Library',
          'MVP Pipeline & Perspective Divide',
          'Barycentric Fill, Back-Face Culling & Z-Buffer',
          'Per-Pixel Lambert Diffuse & Blinn-Phong Specular',
        ],
      },
      {
        category: 'Planned Roadmap',
        items: [
          'Phase 8: Multi-Cube Scene, Materials & Camera',
          'Milestone 2: OpenGL Vertex/Fragment Backend',
          'Milestone 3: .obj Mesh Loading & Mini-Engine Demo',
        ],
      },
    ],
    repoUrl: 'https://github.com/Mike-Petrus/cpu-renderer',
    links: [
      {
        label: 'View on GitHub',
        url: 'https://github.com/Mike-Petrus/cpu-renderer',
        kind: 'github',
      },
    ],
    video: {
      title: 'CPU Renderer — Phase 7 Per-Pixel Lighting Demo',
      localSrc: '/media/renderer/phase7-lighting.mp4',
      placeholderNote:
        'Video slot ready: capture a short clip of the Phase 6 rotating cubes and set `video.localSrc` (e.g., `/media/renderer/phase6-cubes.mp4`) or `video.youtubeId` in `src/data/projects.ts`.',
      aspectRatio: '16/9',
    },
    gallery: [
      {
        id: 'renderer-phase7-lighting',
        alt: '3D lit scene rendered on CPU with Lambert diffuse and Blinn-Phong specular lighting',
        caption: 'Phase 7 milestone: Lambert diffuse and Blinn-Phong specular lighting on the CPU.',
        placeholderLabel: 'Phase 7: Lighting & Shading',
        localSrc: '/media/renderer/phase7-lighting.mp4',
        suggestedPath: '/media/renderer/phase7-lighting.mp4',
      },
      {
        id: 'renderer-phase6-cubes',
        alt: 'Rotating 3D cubes rendered with barycentric fill and Z-buffer on CPU',
        caption: 'Phase 6 milestone: filled triangles with back-face culling and depth buffering.',
        placeholderLabel: 'Phase 6: Filled Cubes & Z-Buffer',
        localSrc: '/media/renderer/phase6-cubes.mp4',
        suggestedPath: '/media/renderer/phase6-cubes.gif',
      },
      {
        id: 'renderer-wireframe',
        alt: 'Wireframe 3D cube rendered through custom MVP projection matrix pipeline',
        caption: 'Phase 5 wireframe projection validating Model-View-Projection and screen mapping.',
        placeholderLabel: 'Phase 5: Wireframe Projection',
        localSrc: '/media/renderer/phase5-wireframe.mp4',
        suggestedPath: '/media/renderer/wireframe-cube.png',
      },
    ],
    readmeMarkdown: `# CPU Renderer (C++)

A cross-platform 3D software renderer built from scratch in **C++** and **SDL3** using **CMake** (Windows + Linux).

## Current Progress: Phase 7 Complete
- **Phase 1–2 (Platform & Framebuffer):** SDL3 window, event/timing loop, and direct pixel framebuffer presentation.
- **Phase 3 (2D Rasterization):** Bresenham line drawing, triangle outlines, and filled triangles.
- **Phase 4–5 (3D Math & Pipeline):** Custom \`Vec3\`/\`Vec4\`/\`Mat4\`, Model-View-Projection transforms, perspective divide, and wireframe cubes.
- **Phase 6 (Real Rasterizer):** Barycentric triangle fill, back-face culling, and Z-buffer depth testing.
- **Phase 7 (Lighting):** Surface normals, Lambert diffuse shading, Blinn-Phong specular highlights, and per-pixel CPU lighting.

## Upcoming Milestones
- **Phase 8 (\`v1.0-software-renderer\`):** Multi-cube scene with independent rotations, distinct materials, and interactive camera movement.
- **Milestone 2:** Swap CPU rasterizer for an OpenGL vertex/fragment shader backend over the same scene architecture.
- **Milestone 3:** \`.obj\` mesh loading, input/camera abstractions, and mini-engine scene demo.

## Build From Source
\`\`\`bash
git clone https://github.com/Mike-Petrus/cpu-renderer.git
cd cpu-renderer
cmake -B build
cmake --build build
\`\`\``,
  },

  // ---------------------------------------------------------------------------
  // Additional Projects (Systems & Full-Stack Software Engineering)
  // ---------------------------------------------------------------------------
  {
    id: 'distributed-paxos-ledger',
    title: 'Fault-Tolerant Distributed Ledger (Paxos)',
    tagline: '5-Node Consensus System with Async TCP & Failure Injection',
    category: 'Distributed Systems & Networking',
    featured: false,
    summary:
      'A 5-node distributed Paxos ledger implemented in Python using asyncio over TCP to validate and replicate transactions reliably across node crashes, timeouts, and network faults.',
    overviewParagraphs: [
      'Built to explore fault-tolerant consensus from first principles, this system coordinates five independent nodes using Paxos leader election, quorum-based voting, and persistent replicated logs so crashed nodes recover cleanly without losing committed state.',
      'All inter-node messaging runs over asynchronous TCP sockets using Python asyncio, explicitly handling dropped connections, message timeouts, and out-of-order packets.',
      'To verify resilience under real-world failure modes, the project includes a Linux Bash automation harness that orchestrates multi-node launches and injects crash and partition scenarios automatically.',
    ],
    highlights: [
      '5-node Paxos consensus supporting leader election and quorum transaction replication',
      'Persistent replicated log enabling crash recovery and state catch-up',
      'Asynchronous TCP networking via Python asyncio handling timeouts, drops, and reordering',
      'Linux Bash test harness automating cluster orchestration and failure injection',
    ],
    techTags: ['Python', 'Asyncio', 'TCP', 'Distributed Systems', 'Linux / Bash'],
    techBreakdown: [
      {
        category: 'Consensus & Storage',
        items: ['Paxos Leader Election', 'Quorum-Based Replication', 'Persistent Crash-Recovery Log'],
      },
      {
        category: 'Networking & Testing',
        items: ['Python Asyncio TCP Transport', 'Timeout & Out-of-Order Handling', 'Bash Failure-Injection Harness'],
      },
    ],
    // Private repository — no public repo link or media
    gallery: [],
    readmeMarkdown: `# Fault-Tolerant Distributed Ledger (Paxos)

## Overview
A 5-node distributed ledger implementing the **Paxos consensus protocol** in Python to replicate and verify transactions despite node failures and unreliable network delivery.

## Core Engineering Highlights
- **Consensus & Recovery:** Leader election, quorum-based commit validation, and persistent replicated log playback for crashed nodes.
- **Async TCP Layer:** Built on Python \`asyncio\` to handle concurrent peers, dropped sockets, timeouts, and out-of-order messages.
- **Failure Testing:** Linux Bash harness orchestrating multi-node startup and injecting live failure scenarios.`,
  },
  {
    id: 'recmanager-ucsb',
    title: 'RecManager (UCSB)',
    tagline: 'Full-Stack Academic Recommendation Platform in Spring Boot & React',
    category: 'Full-Stack Software Engineering',
    featured: false,
    summary:
      'A full-stack web application engineered at UC Santa Barbara to streamline recommendation requests between students and faculty, backed by Spring Boot REST APIs, PostgreSQL, React, and automated CI/CD testing.',
    overviewParagraphs: [
      'Developed as part of an Agile Kanban engineering team at UCSB, RecManager manages end-to-end recommendation workflows for students and faculty through structured REST endpoints and relational PostgreSQL persistence.',
      'Backend services were built with Java and Spring Boot to handle authenticated CRUD workflows, paired with a React frontend providing client-side routing, validated forms, and data-driven status views.',
      'Code quality and regression safety were enforced via GitHub Actions CI pipelines running automated unit, integration, and end-to-end tests with JaCoCo and Jest coverage gates alongside pull-request code reviews.',
    ],
    highlights: [
      'Java, Spring Boot, and PostgreSQL REST backend supporting full CRUD request workflows',
      'React frontend featuring client-side routing, forms, API integration, and data-driven views',
      'Automated unit, integration, and E2E CI pipelines in GitHub Actions with JaCoCo and Jest coverage',
      'Built in an Agile Kanban team using pull requests, peer code reviews, and sprint planning',
    ],
    techTags: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'GitHub Actions'],
    techBreakdown: [
      {
        category: 'Backend & Database',
        items: ['Java', 'Spring Boot REST APIs', 'PostgreSQL CRUD Workflows'],
      },
      {
        category: 'Frontend',
        items: ['React', 'Routing & Form Validation', 'API-Driven Views'],
      },
      {
        category: 'Quality & Process',
        items: ['GitHub Actions CI', 'JaCoCo & Jest Coverage', 'Agile Kanban & PR Reviews'],
      },
    ],
    // Private repository — no public repo link or media
    gallery: [],
    readmeMarkdown: `# RecManager — UC Santa Barbara

## Overview
Full-stack web platform managing recommendation letter requests between students and faculty at UCSB.

## Architecture & Delivery
- **Backend:** Java, Spring Boot REST APIs, and PostgreSQL persistence for CRUD workflows.
- **Frontend:** React UI with routing, interactive forms, and live API-backed dashboards.
- **Automated QA:** GitHub Actions pipelines enforcing unit, integration, and end-to-end test coverage via **JaCoCo** and **Jest**.`,
  },
];

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => project.featured
);

export const ADDITIONAL_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => !project.featured
);