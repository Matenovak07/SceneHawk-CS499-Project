
# SceneHawk Frontend Component Guide

## Overview

SceneHawk uses reusable React components to maintain consistent
visual presentation, accessibility, and interaction patterns.

The shared component system is located in `src/components`.

## Existing UI primitives

### Layout
- Container: consistent page width and horizontal spacing.
- Band: full-width section with optional surface background.
- PageHeader: standardized page title and introduction.
- SectionTitle: reusable section headings.

### Presentation
- Card: bordered content container with optional navigation.
- CardHeader: card heading region.
- CardBody: card content region.
- CardFooter: card action or metadata region.
- CardGrid: responsive card layout.
- Tag: compact metadata and category label.
- StatusBadge: status indicator.

### Feedback
- Notice: informational or warning message.
- EmptyState: explains when a section has no content.
- ErrorState: presents an error and optional retry action.
- Skeleton: loading placeholder.
- LoadingCard: placeholder for film cards.
- LoadingList: repeated loading placeholders.
- Tooltip: additional contextual information.
- ConfirmDialog: confirmation before an important action.

## Usage examples

### Loading results

```tsx
import { LoadingList } from "@/components/feedback";

<LoadingList count={3} />
```

### Empty results

```tsx
import { EmptyState } from "@/components/feedback";

<EmptyState
  title="No films found"
  description="Try describing the mood or story differently."
/>
```

### Error handling

```tsx
import { ErrorState } from "@/components/feedback";

<ErrorState
  title="Search unavailable"
  message="The film database could not be reached."
  onRetry={() => window.location.reload()}
/>
```

### Cards

```tsx
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
} from "@/components/ui";

<Card>
  <CardHeader>Film information</CardHeader>
  <CardBody>Film description goes here.</CardBody>
  <CardFooter>Additional information</CardFooter>
</Card>
```

## Design conventions

- Use shared design tokens from globals.css.
- Avoid introducing arbitrary colors.
- Use consistent border, surface, and text utilities.
- Prefer responsive layouts.
- Use semantic HTML elements.
- Include accessible names for interactive controls.
- Preserve visible keyboard focus.
- Respect reduced-motion preferences.

## Adding a component

1. Check whether an existing component already solves the problem.
2. Keep component responsibilities focused.
3. Define explicit TypeScript props.
4. Include accessible labels and semantic structure.
5. Reuse existing design tokens.
6. Test loading, empty, and error states where relevant.
