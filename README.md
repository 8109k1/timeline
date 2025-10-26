# Timeline/Gantt View Component

A comprehensive, production-ready timeline component built with React, TypeScript, and Tailwind CSS. Features horizontal time-based visualization with drag-and-drop functionality, task dependencies, and multiple view modes.

## Features

- **Horizontal Timeline Visualization**: Clean, professional timeline layout with time-based columns
- **Drag & Drop**: Full drag-and-drop support for moving and resizing tasks using @dnd-kit
- **Multiple View Modes**: Day, week, and month views with automatic scaling
- **Task Dependencies**: Visual dependency lines between related tasks
- **Task Management**: Create, edit, and manage tasks with detailed properties
- **Progress Tracking**: Visual progress indicators on task bars
- **Resource Allocation**: Organize tasks by resources/rows
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation and ARIA support
- **Performance**: Optimized rendering with React.memo and efficient updates
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **@dnd-kit/core** for drag-and-drop functionality
- **Day.js** for date manipulation
- **Vite** for build tooling
- **Storybook** for component documentation

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
# Start development server
npm run dev

# Start Storybook
npm run storybook

# Build for production
npm run build

# Build Storybook
npm run build-storybook
```

## Component Architecture

```
src/
├── components/
│   ├── Timeline/
│   │   ├── TimelineView.tsx          # Main timeline component
│   │   ├── TimelineGrid.tsx          # Time grid with headers
│   │   ├── TimelineRow.tsx           # Individual resource rows
│   │   ├── TaskBar.tsx               # Draggable task bars
│   │   ├── TaskDetailSidebar.tsx     # Task editing sidebar
│   │   ├── DependencyLine.tsx         # Dependency visualization
│   │   ├── TimelineView.stories.tsx  # Storybook stories
│   │   └── sample.data.ts            # Sample data
│   └── primitives/
│       └── Button.tsx                # Reusable button component
├── hooks/
│   └── useTimeline.ts                # Timeline state management
├── types/
│   └── timeline.types.ts             # TypeScript interfaces
├── utils/
│   ├── date.utils.ts                 # Date calculation utilities
│   ├── position.utils.ts             # Position/dimension utilities
│   ├── dependency.utils.ts           # Dependency management
│   └── validation.utils.ts           # Data validation
└── styles/
    ├── globals.css                   # Global styles
    └── animations.css                # Animation definitions
```

## Usage

```tsx
import { TimelineView } from '@/components/Timeline/TimelineView';

function App() {
  const rows = [
    {
      id: 'row-1',
      label: 'Frontend Team',
      tasks: ['task-1', 'task-2']
    }
  ];

  const tasks = {
    'task-1': {
      id: 'task-1',
      rowId: 'row-1',
      title: 'Design System',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-01-15'),
      progress: 75,
      color: 'blue',
      assignee: 'John Doe'
    }
  };

  return (
    <TimelineView
      rows={rows}
      tasks={tasks}
      startDate={new Date('2024-01-01')}
      endDate={new Date('2024-03-31')}
      viewMode="week"
      onTaskUpdate={(taskId, updates) => console.log('Update:', taskId, updates)}
      onTaskMove={(taskId, rowId, newStartDate) => console.log('Move:', taskId, rowId, newStartDate)}
    />
  );
}
```

## Props API

### TimelineView

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `rows` | `TimelineRow[]` | Yes | Array of timeline rows/resources |
| `tasks` | `Record<string, TimelineTask>` | Yes | Object mapping task IDs to task objects |
| `startDate` | `Date` | Yes | Start date of the timeline |
| `endDate` | `Date` | Yes | End date of the timeline |
| `viewMode` | `'day' \| 'week' \| 'month'` | Yes | Time scale view mode |
| `onTaskUpdate` | `(taskId: string, updates: Partial<TimelineTask>) => void` | No | Callback when task is updated |
| `onTaskMove` | `(taskId: string, rowId: string, newStartDate: Date) => void` | No | Callback when task is moved |
| `onTaskResize` | `(taskId: string, newEndDate: Date) => void` | No | Callback when task is resized |
| `onTaskClick` | `(task: TimelineTask) => void` | No | Callback when task is clicked |
| `onDependencyCreate` | `(fromTaskId: string, toTaskId: string) => void` | No | Callback when dependency is created |
| `onDependencyRemove` | `(dependencyId: string) => void` | No | Callback when dependency is removed |

## Accessibility

The component follows WCAG 2.1 AA guidelines:

- **Keyboard Navigation**: Full keyboard support with Tab, Arrow keys, Enter, and Escape
- **ARIA Labels**: Proper labeling of interactive elements
- **Focus Management**: Logical focus order and visible focus indicators
- **Screen Reader Support**: Semantic HTML and ARIA attributes

## Performance

- **Virtual Scrolling**: Efficient rendering of large datasets
- **Memoization**: React.memo and useMemo for optimized re-renders
- **Bundle Size**: Optimized build under 200kb gzipped
- **Lazy Loading**: Components loaded on demand

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests and stories
5. Submit a pull request

## License

MIT License - see LICENSE file for details
