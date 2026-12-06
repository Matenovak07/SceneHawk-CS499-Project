
# SceneHawk Frontend Architecture

## Technology

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- App Router

## Directory structure

```text
src/
├── app/
│   ├── about/
│   ├── api/
│   ├── catalog/
│   ├── chat/
│   ├── collections/
│   ├── film/
│   ├── search/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── feedback.tsx
│   ├── ui.tsx
│   ├── MatchCard.tsx
│   ├── TableMatchCard.tsx
│   ├── ChatPanel.tsx
│   ├── SearchBox.tsx
│   ├── AskBox.tsx
│   └── SiteNav.tsx
│
└── lib/
    ├── types.ts
    └── feelings/
```

## Application structure

The application uses the Next.js App Router.

Pages are responsible for rendering route-specific content.
Reusable React components handle shared interface behavior.
The lib directory contains application logic and shared types.

## Search flow

1. A visitor enters a natural-language film request.
2. The search page reads the query.
3. The server-side search function interprets the request.
4. The film retrieval system returns matching records.
5. Result components display the matches and supporting information.

## Chat flow

1. The visitor submits a message.
2. ChatPanel sends a POST request to /api/chat.
3. The API route processes the request.
4. The recommendation service returns a response and film records.
5. The interface displays the response and results.

## Component architecture

The shared UI layer provides layout, typography, cards,
labels, tags, and buttons.

The feedback layer provides loading, empty, error,
tooltip, and confirmation components.

Feature-specific components compose these primitives.

## Design principles

- Reuse shared components.
- Keep data retrieval separate from presentation.
- Use TypeScript interfaces for shared data.
- Make loading and error states explicit.
- Preserve mobile usability.
- Design for keyboard and screen-reader access.
