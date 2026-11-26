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
    tagline: 'C# / Unity Turn-Based RPG Combat Architecture',
    category: 'Gameplay Systems & Architecture',
    featured: true,
    spotlightRank: 'primary',
    status: 'Active Architecture Showcase',
    summary:
      'A modular, command-driven turn-based RPG combat system built in C# and Unity. Designed to decouple simulation logic from presentation, enabling deterministic turn resolution, composable status effects, and isolated unit testing.',
    overviewParagraphs: [
      'Ashes explores how to structure complex turn-based RPG combat so designers and engineers can iterate safely without creating tangled MonoBehaviour dependencies. Combat state, turn scheduling, and ability resolution run inside a pure C# simulation layer isolated from Unity scene objects.',
      'Actions are modeled as explicit command objects flowing through a deterministic execution pipeline—resolving initiative order, pre-action modifiers, damage calculations, status effect triggers, and death/victory checks before emitting typed domain events to the presentation layer.',
      'By separating simulation ticks from animations, VFX, and UI updates, combat encounters can be stepped headlessly in automated tests, replayed deterministically, and extended with new abilities or passives without modifying core loop code.',
    ],
    highlights: [
      'Decoupled pure C# combat simulation kernel independent of MonoBehaviour lifecycle',
      'Command & action queue pipeline supporting interrupts, reactions, and multi-stage skills',
      'Data-driven ScriptableObject ability and status-effect composition',
      'Typed event bus bridging simulation state transitions to async UI/animation playback',
    ],
    techTags: ['C#', 'Unity', 'Command Pattern', 'State Machines', 'ScriptableObjects'],
    techBreakdown: [
      {
        category: 'Language & Engine',
        items: ['C# (.NET Standard 2.1)', 'Unity 6 / URP', 'ScriptableObject Data Assets'],
      },
      {
        category: 'Architecture & Patterns',
        items: [
          'Command & Action Queue',
          'Deterministic Turn Scheduler',
          'Domain Event Bus',
          'Observer / Mediator UI Binding',
        ],
      },
      {
        category: 'Verification & Tooling',
        items: ['NUnit EditMode Simulation Tests', 'Custom Combat State Inspector'],
      },
    ],
    // TODO: Update to specific repository URL when public
    repoUrl: 'https://github.com/Mike-Petrus',
    links: [
      {
        label: 'GitHub Profile / Repo',
        url: 'https://github.com/Mike-Petrus',
        kind: 'github',
      },
    ],
    video: {
      title: 'Ashes — Turn-Based Combat Pipeline Walkthrough',
      // Set youtubeId (e.g. 'dQw4w9WgXcQ') or localSrc (e.g. '/media/ashes/demo.mp4') when ready
      placeholderNote:
        'Video slot ready: set `video.youtubeId` or `video.localSrc` (e.g., `/media/ashes/combat-demo.mp4`) in `src/data/projects.ts`.',
      aspectRatio: '16/9',
    },
    gallery: [
      {
        id: 'ashes-encounter',
        alt: 'Ashes turn-based combat encounter and action queue UI',
        caption: 'Turn-order timeline, targeting preview, and decoupled HUD presentation.',
        placeholderLabel: 'Combat Encounter & Action Queue',
        suggestedPath: '/media/ashes/combat-encounter.png',
      },
      {
        id: 'ashes-architecture',
        alt: 'Ashes command execution and simulation-to-view event diagram',
        caption: 'Simulation loop separating deterministic C# state from Unity presentation.',
        placeholderLabel: 'Combat Architecture & State Flow',
        suggestedPath: '/media/ashes/architecture-flow.png',
      },
      {
        id: 'ashes-abilities',
        alt: 'Ashes ScriptableObject ability and status modifier inspector',
        caption: 'Composable ability definitions and status modifier stacking rules.',
        placeholderLabel: 'Data-Driven Ability & Modifier Config',
        suggestedPath: '/media/ashes/ability-inspector.png',
      },
    ],
    readmeMarkdown: `# Ashes — Combat Architecture Excerpt

## Design Goals
1. **Zero engine coupling in core combat rules** — All turn math, targeting validation, and modifier stacking live in pure C# assemblies.
2. **Deterministic command resolution** — Player inputs and AI decisions produce immutable \`ICombatCommand\` payloads executed sequentially.
3. **Async presentation without blocking logic** — Visual sequences subscribe to combat domain events and report completion handles cleanly.

## Execution Pipeline
- **TurnPhase.Initiative** — Computes dynamic turn order using unit speed, haste/slow modifiers, and queued interrupts.
- **TurnPhase.Targeting** — Validates range, resource costs, and line-of-effect predicates before committing an action.
- **TurnPhase.Resolution** — Applies ordered damage/heal/status payloads through a modifier stack (\`IStatModifier\`).
- **TurnPhase.Cleanup** — Ticks duration counters, checks defeat conditions, and advances the timeline.

## Core Command Interface
\`\`\`csharp
public interface ICombatCommand
{
    UnitId SourceId { get; }
    bool CanExecute(in CombatState state);
    IReadOnlyList<CombatEvent> Execute(CombatState state);
}
\`\`\`

> Separating *what happened* (\`CombatEvent\`) from *how it looks* allows full combat encounters to run in EditMode unit tests in milliseconds.`,
  },
  {
    id: 'cpp-3d-software-renderer',
    title: 'C++ 3D Software Renderer',
    tagline: 'Custom CPU Rasterizer & Graphics Pipeline in C++ & SDL3',
    category: 'Graphics Programming & Low-Level Systems',
    featured: true,
    spotlightRank: 'secondary',
    status: 'Core Graphics Project',
    summary:
      'A ground-up 3D software renderer written in modern C++ using SDL3 strictly for windowing and framebuffer presentation. Implements the full transformation, clipping, rasterization, and shading pipeline on the CPU.',
    overviewParagraphs: [
      'Built to demystify every stage of the hardware graphics pipeline, this project implements 3D rendering from raw vertex buffers to pixels on screen without OpenGL, Vulkan, or Direct3D draw calls.',
      'Meshes pass through custom vector/matrix math (Model, View, and Perspective Projection transforms), homogeneous clipping, backface culling, perspective-correct barycentric interpolation, and depth testing against a dedicated Z-buffer.',
      'SDL3 handles cross-platform window management, input polling, and blitting the CPU color buffer to a streaming texture, paired with real-time toggles for wireframe, flat/Gouraud shading, texture mapping, and depth-buffer visualization.',
    ],
    highlights: [
      'Custom SIMD-friendly vec3/vec4/mat4 linear algebra and camera controller',
      'Backface culling, view-frustum clipping, and perspective-correct attribute interpolation',
      'Triangle rasterizer with 1/w depth buffering and sub-pixel edge evaluation',
      'Runtime shading modes: wireframe, flat, Gouraud, textured diffuse, and Z-buffer debug',
    ],
    techTags: ['C++20', 'SDL3', '3D Math', 'Rasterization', 'CMake'],
    techBreakdown: [
      {
        category: 'Language & Platform',
        items: ['C++20', 'SDL3 (Window, Input, Streaming Texture)', 'CMake Build System'],
      },
      {
        category: 'Rendering Pipeline',
        items: [
          'MVP Matrix Pipeline',
          'Barycentric Triangle Rasterizer',
          'Perspective-Correct UV Mapping',
          'Z-Buffer & Backface Culling',
        ],
      },
      {
        category: 'Diagnostics & Formats',
        items: ['Wavefront .OBJ Loader', 'Wireframe & Depth Debug Modes', 'Frame Timing Overlay'],
      },
    ],
    // TODO: Update to specific repository URL when public
    repoUrl: 'https://github.com/Mike-Petrus',
    links: [
      {
        label: 'GitHub Profile / Repo',
        url: 'https://github.com/Mike-Petrus',
        kind: 'github',
      },
    ],
    video: {
      title: 'C++ 3D Software Renderer — Pipeline Demo',
      placeholderNote:
        'Video slot ready: set `video.youtubeId` or `video.localSrc` (e.g., `/media/renderer/demo.mp4`) in `src/data/projects.ts`.',
      aspectRatio: '16/9',
    },
    gallery: [
      {
        id: 'renderer-textured',
        alt: 'Textured 3D mesh rendered via custom C++ CPU rasterizer',
        caption: 'Perspective-correct UV mapping with directional diffuse lighting.',
        placeholderLabel: 'Textured Mesh & Diffuse Lighting',
        suggestedPath: '/media/renderer/textured-mesh.png',
      },
      {
        id: 'renderer-debug',
        alt: 'Wireframe and Z-buffer debug visualization modes',
        caption: 'Diagnostic viewports toggling triangle edges and linearized depth buffer.',
        placeholderLabel: 'Wireframe & Z-Buffer Debug Views',
        suggestedPath: '/media/renderer/debug-views.png',
      },
      {
        id: 'renderer-pipeline',
        alt: 'CPU rasterizer vertex-to-fragment stage breakdown',
        caption: 'Frame timing breakdown across transform, clipping, and pixel fill stages.',
        placeholderLabel: 'Pipeline Stage Timing Breakdown',
        suggestedPath: '/media/renderer/pipeline-profiling.png',
      },
    ],
    readmeMarkdown: `# C++ 3D Software Renderer

## Pipeline Overview
Every frame clears the color and depth buffers, transforms indexed triangle meshes through world/camera/projection space, and rasterizes visible triangles directly into a linear \`uint32_t\` ARGB framebuffer presented via SDL3.

### Stages Implemented
- **Vertex Transform** — Local -> World -> View -> Clip space using custom 4x4 column-major matrices.
- **Culling & Clipping** — View-space backface culling via cross-product winding check plus near/far plane clipping.
- **Rasterization** — Bounding-box scan with edge-function barycentric coordinates and \`1/z\` perspective-correct interpolation.
- **Shading** — Per-face flat normals, vertex-interpolated lighting, and nearest/bilinear texture sampling.

## Triangle Rasterization Kernel
\`\`\`cpp
for (int y = min_y; y <= max_y; ++y) {
    for (int x = min_x; x <= max_x; ++x) {
        const Vec3 w = barycentric(p0, p1, p2, Vec2{x + 0.5f, y + 0.5f});
        if (w.x >= 0.0f && w.y >= 0.0f && w.z >= 0.0f) {
            const float inv_z = w.x * inv_z0 + w.y * inv_z1 + w.z * inv_z2;
            if (inv_z > depth_buffer.at(x, y)) {
                depth_buffer.set(x, y, inv_z);
                framebuffer.set(x, y, shade_pixel(w, inv_z));
            }
        }
    }
}
\`\`\``,
  },

  // ---------------------------------------------------------------------------
  // Additional Projects (Starter entries — replace or extend with your own)
  // ---------------------------------------------------------------------------
  {
    id: 'encounter-balance-validator',
    title: 'Encounter & Balance Data Validator',
    tagline: 'Static Analysis CLI for Game Economy & Combat Configs',
    category: 'Gameplay Tooling',
    featured: false,
    summary:
      'A standalone C# / .NET CLI tool that validates JSON/YAML encounter tables, stat curves, and ability references in CI before broken designer data reaches a build.',
    overviewParagraphs: [
      'Data-driven games often fail silently at runtime when an ability references a missing status ID or a stat curve produces NaN values. This validator runs schema, referential integrity, and combat-budget invariants in under a second.',
      'Designed as a zero-engine-dependency CLI so it runs smoothly inside GitHub Actions pull requests as well as local pre-commit hooks.',
    ],
    highlights: [
      'Referential integrity checks across abilities, loot tables, and encounter waves',
      'Deterministic curve boundary & DPS budget linting with clear line-numbered diagnostics',
      'Fast single-binary execution suited for CI pipelines',
    ],
    techTags: ['C#', '.NET 8', 'CLI Tooling', 'xUnit'],
    techBreakdown: [
      {
        category: 'Core Stack',
        items: ['C# 12', '.NET 8', 'System.Text.Json'],
      },
      {
        category: 'Quality & CI',
        items: ['xUnit Test Suite', 'SARIF / Exit-Code Reporting'],
      },
    ],
    // TODO: Update to specific repository URL
    repoUrl: 'https://github.com/Mike-Petrus',
    gallery: [
      {
        id: 'validator-cli',
        alt: 'CLI diagnostic output showing schema and reference errors',
        caption: 'Terminal output highlighting broken ability references and curve bounds.',
        placeholderLabel: 'CLI Validation Output',
        suggestedPath: '/media/validator/cli-output.png',
      },
    ],
    readmeMarkdown: `# Encounter & Balance Data Validator

*Starter project template — replace this excerpt with your actual project README in \`src/data/projects.ts\`.*

## Purpose
Catches broken IDs, circular status dependencies, and out-of-bounds scaling curves during CI builds before assets are packaged.

## Usage
\`\`\`bash
dotnet run --project Validator.Cli -- --data ./GameData --strict
\`\`\``,
  },
  {
    id: 'match-telemetry-pipeline',
    title: 'Match Telemetry & Event Pipeline',
    tagline: 'Typed Event Ingestion & Session Analytics Service',
    category: 'Backend & Systems SWE',
    featured: false,
    summary:
      'A lightweight TypeScript/Node.js telemetry API and PostgreSQL schema for ingesting structured gameplay events, aggregating session metrics, and querying balance anomalies.',
    overviewParagraphs: [
      'Built to demonstrate clean backend engineering alongside game domain knowledge: strict runtime payload validation, batched writes, idempotent event ingestion, and indexed analytical queries.',
      'Structured around clean service boundaries so game clients can flush compact JSON batches without blocking gameplay threads.',
    ],
    highlights: [
      'Schema-validated batch ingestion endpoint with idempotency keys',
      'Normalized PostgreSQL event and session tables with materialized rollups',
      'Docker Compose local environment for reproducible integration testing',
    ],
    techTags: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    techBreakdown: [
      {
        category: 'Service & API',
        items: ['TypeScript', 'Node.js', 'REST JSON Batching'],
      },
      {
        category: 'Storage & Ops',
        items: ['PostgreSQL', 'SQL Migrations', 'Docker Compose'],
      },
    ],
    // TODO: Update to specific repository URL
    repoUrl: 'https://github.com/Mike-Petrus',
    gallery: [
      {
        id: 'telemetry-schema',
        alt: 'Telemetry ingestion flow and PostgreSQL query metrics',
        caption: 'Batch ingestion pipeline and aggregated encounter win-rate queries.',
        placeholderLabel: 'Ingestion Pipeline & Schema',
        suggestedPath: '/media/telemetry/pipeline-diagram.png',
      },
    ],
    readmeMarkdown: `# Match Telemetry & Event Pipeline

*Starter project template — replace this excerpt with your actual project README in \`src/data/projects.ts\`.*

## Highlights
- Batched client ingestion with strict TypeScript payload validation.
- Indexed session timelines and encounter outcome views in PostgreSQL.`,
  },
  {
    id: 'ai-behavior-sandbox',
    title: 'Modular AI Behavior & Steering Sandbox',
    tagline: 'Behavior Trees & Context Steering Simulation in C++',
    category: 'Gameplay AI & Simulation',
    featured: false,
    summary:
      'An interactive C++ sandbox comparing finite state machines, behavior trees, and context-based steering behaviors with real-time debug overlays.',
    overviewParagraphs: [
      'Focuses on legible, deterministic AI decision-making and smooth obstacle avoidance for multi-agent encounters.',
      'Includes live inspection of active behavior tree nodes, blackboard variables, and danger/interest steering rays.',
    ],
    highlights: [
      'Header-only templated Behavior Tree runtime with typed Blackboard storage',
      'Context-map steering combining attraction, avoidance, and formation weights',
      'Live debug visualization of agent perception cones and node states',
    ],
    techTags: ['C++', 'SDL3', 'Behavior Trees', 'Steering'],
    techBreakdown: [
      {
        category: 'Simulation',
        items: ['C++20', 'Behavior Tree Runtime', 'Context Steering'],
      },
      {
        category: 'Visualization',
        items: ['SDL3 2D Debug Renderer', 'Spatial Grid Partitioning'],
      },
    ],
    // TODO: Update to specific repository URL
    repoUrl: 'https://github.com/Mike-Petrus',
    gallery: [
      {
        id: 'ai-sandbox',
        alt: 'Multi-agent steering vectors and behavior tree debug overlay',
        caption: 'Real-time steering interest/danger vectors and active BT node trace.',
        placeholderLabel: 'Steering & Behavior Tree Overlay',
        suggestedPath: '/media/ai-sandbox/steering-debug.png',
      },
    ],
    readmeMarkdown: `# Modular AI Behavior & Steering Sandbox

*Starter project template — replace this excerpt with your actual project README in \`src/data/projects.ts\`.*

## Implemented Systems
- Composite nodes (\`Sequence\`, \`Selector\`, \`Parallel\`) and cooldown/condition decorators.
- Spatial hash grid for \`O(1)\` neighbor queries during crowd separation.`,
  },
  {
    id: 'urp-shader-suite',
    title: 'URP Post-Processing & Shader Suite',
    tagline: 'Custom Render Features & Stylized HLSL Effects',
    category: 'Graphics & Technical Art',
    featured: false,
    summary:
      'A collection of custom HLSL shaders and Unity URP ScriptableRenderFeatures covering screen-space outlines, stylized fog, and dithered dissolve transitions.',
    overviewParagraphs: [
      'Explores extending Unity’s Universal Render Pipeline via ScriptableRendererFeature passes while keeping GPU bandwidth predictable on mid-range hardware.',
      'Each shader includes clean material inspector controls and documented math breakdowns.',
    ],
    highlights: [
      'Depth + normal edge-detection outline pass via URP ScriptableRenderPass',
      'Height- and distance-blended atmospheric fog with artist-friendly gradients',
      'Zero-allocation render pass setup compatible with Render Graph',
    ],
    techTags: ['HLSL', 'Unity URP', 'C#', 'Shaders'],
    techBreakdown: [
      {
        category: 'Rendering',
        items: ['HLSL', 'Unity URP ScriptableRenderPass', 'Depth/Normals Sampling'],
      },
      {
        category: 'Tooling',
        items: ['C# Render Feature Config', 'Custom MaterialPropertyDrawer'],
      },
    ],
    // TODO: Update to specific repository URL
    repoUrl: 'https://github.com/Mike-Petrus',
    gallery: [
      {
        id: 'shader-outlines',
        alt: 'Depth and normal edge-detection outline shader comparison',
        caption: 'Screen-space Sobel depth/normal outline pass with configurable thresholds.',
        placeholderLabel: 'Depth/Normal Outline Pass',
        suggestedPath: '/media/shaders/outline-comparison.png',
      },
    ],
    readmeMarkdown: `# URP Post-Processing & Shader Suite

*Starter project template — replace this excerpt with your actual project README in \`src/data/projects.ts\`.*

## Included Effects
- **Edge Outline Pass** — Combines view-space normal discontinuities and linearized depth deltas.
- **Dithered Dissolve** — Ordered Bayer matrix alpha clipping avoiding transparent sorting issues.`,
  },
];

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => project.featured
);

export const ADDITIONAL_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => !project.featured
);
