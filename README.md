# @changelogai/react

React components for displaying changelogs from Changelog AI. This package provides ready-to-use components that fetch and display your changelogs with beautiful styling.

## Installation

```bash
npm install @changelogai/react
```

## Prerequisites

Make sure you have the `@changelogai/core` package configured with your API key:

```env
CHANGELOG_AI_API_SECRET=clai_*******
```

## Quick Start

```tsx
import { ChangelogList } from "@changelogai/react";
import "@changelogai/react/styles.css";

export default function ChangelogPage() {
  return (
    <div className="container mx-auto py-8">
      <h1>Changelog</h1>
      <ChangelogList />
    </div>
  );
}
```

## Components

### ChangelogList

The main component that fetches and displays all your changelogs.

```tsx
import { ChangelogList } from "@changelogai/react";

<ChangelogList
  showTimeline={true}
  dateFormat="MMMM d, yyyy"
  onLoad={(changelogs) => console.log("Loaded:", changelogs)}
  onError={(error) => console.error("Error:", error)}
  className="my-custom-class"
/>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Custom class name for the container |
| `showTimeline` | `boolean` | `true` | Whether to show the timeline decoration |
| `dateFormat` | `string` | `"MMMM d, yyyy"` | Date format string (date-fns format) |
| `loadingComponent` | `ReactNode` | - | Custom loading component |
| `errorComponent` | `(error: string) => ReactNode` | - | Custom error component |
| `emptyComponent` | `ReactNode` | - | Custom empty state component |
| `onLoad` | `(changelogs: Changelog[]) => void` | - | Callback when changelogs are loaded |
| `onError` | `(error: string) => void` | - | Callback when an error occurs |

### ChangelogItem

Individual changelog item component for custom layouts.

```tsx
import { ChangelogItem } from "@changelogai/react";

<ChangelogItem
  changelog={changelog}
  dateFormat="MMM d, yyyy"
  showTimelineDot={true}
/>
```

### ReadOnlyEditor

TipTap-based rich text renderer for changelog content.

```tsx
import { ReadOnlyEditor } from "@changelogai/react";

<ReadOnlyEditor content={changelog.content} />
```

## Styling

Import the default styles:

```tsx
import "@changelogai/react/styles.css";
```

### CSS Custom Properties

You can customize the appearance by overriding CSS classes:

```css
/* Override primary color */
.changelogai-timeline-dot {
  background-color: #your-color;
}

/* Override card styles */
.changelogai-card {
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

### Dark Mode

The package includes automatic dark mode support using `prefers-color-scheme`.

## Custom Loading/Error States

```tsx
<ChangelogList
  loadingComponent={<MyCustomLoader />}
  errorComponent={(error) => <MyCustomError message={error} />}
  emptyComponent={<MyCustomEmptyState />}
/>
```

## TypeScript

The package is fully typed. Import types as needed:

```tsx
import type { Changelog, ChangelogListProps } from "@changelogai/react";
```

## License

MIT
