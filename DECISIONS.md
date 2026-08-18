# FocusFlow — Design Decisions

## 1. Why this approach?

I chose vanilla HTML, CSS, and JavaScript instead of React, Next.js, or another framework because this product landing page does not require a complex virtual DOM, state management library, or client-side routing. Keeping the implementation in pure web standards ensures that every single line of code is directly inspectable, free of build-step overhead, and easy to explain line-by-line in a technical interview.

## 2. Key product decisions

- **Integrated Interactive Product Dashboard**: Rather than presenting static screenshots or mock illustrations, the hero contains a working CSS/JS dashboard interface. Users can toggle between three real-world focus priorities ("Finish Portfolio", "Prepare Interview", "Study DSA"), directly experiencing how FocusFlow distills a sprawling backlog into a single active focus task with clear subtasks and progress metrics.
- **Functional Focus Session (Countdown Timer)**: Clicking "Start Focus Session" transforms the dashboard card into an active 25-minute focus session state with a live countdown timer, pause/resume capability, pulsating session indicator, and clean session termination. This turns the landing page from a passive pitch into an immediate product demonstration.
- **Product Philosophy Section**: Added a concise editorial quote section ("Your task list shouldn't become another task.") between Features and Progress to clearly emphasize FocusFlow's unique brand proposition: eliminating task management overhead.

## 3. Trade-offs

- **Client-Side Simulation vs. Full Backend**: I prioritized visual craft, responsive ergonomics, and realistic micro-interactions over full database persistence. In a full production app, sessions and tasks would synchronize to a backend API; here, keeping state in a clean, self-contained client data object ensures immediate interactivity with zero server latency or setup requirements.
- **Native Typography & Zero Dependencies**: Used a robust system font stack (prioritizing Inter where installed) and inline CSS/SVG shapes rather than heavy third-party icon libraries or web font CDNs, allowing the entire page to render with instant zero-layout-shift performance offline.

## 4. AI usage

AI was utilized transparently for:

Brainstorming the product concept and structural flow
Designing the section rhythm (Hero → Product Preview → Features → Philosophy → Progress → CTA)
Drafting responsive layout variants for different viewport sizes
Reviewing accessibility considerations such as semantic elements, ARIA attributes, keyboard interaction, and reduced-motion support
Developing and refining frontend interaction logic
Reviewing CSS layout and responsive behavior
Every generated block was reviewed, tested across multiple browser viewports, and refactored for clarity and maintainability.
