import React from 'react';
import { Meta, Story } from '@storybook/react';
import { TimelineView } from './TimelineView';
import { sampleRows, sampleTasks } from './sample.data';

export default {
  title: 'Timeline/TimelineView',
  component: TimelineView,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A comprehensive timeline component for project management with drag-and-drop functionality, task dependencies, and multiple view modes.',
      },
    },
  },
  argTypes: {
    viewMode: {
      control: { type: 'select' },
      options: ['day', 'week', 'month'],
      description: 'The time scale view mode',
    },
    startDate: {
      control: { type: 'date' },
      description: 'The start date of the timeline',
    },
    endDate: {
      control: { type: 'date' },
      description: 'The end date of the timeline',
    },
  },
} as Meta;

const Template: Story = (args) => (
  <div style={{ height: 600, padding: '20px' }}>
    <TimelineView {...args} />
  </div>
);

export const Default = Template.bind({});
Default.args = {
  rows: sampleRows,
  tasks: sampleTasks,
  startDate: new Date(2024, 0, 1),
  endDate: new Date(2024, 2, 31),
  viewMode: 'week',
  onTaskUpdate: () => {},
  onTaskMove: () => {},
};
Default.storyName = 'Default Timeline';

export const DayView = Template.bind({});
DayView.args = {
  ...Default.args,
  viewMode: 'day',
  startDate: new Date(2024, 0, 1),
  endDate: new Date(2024, 0, 31),
};
DayView.storyName = 'Day View';

export const MonthView = Template.bind({});
MonthView.args = {
  ...Default.args,
  viewMode: 'month',
  startDate: new Date(2024, 0, 1),
  endDate: new Date(2024, 11, 31),
};
MonthView.storyName = 'Month View';

export const EmptyTimeline = Template.bind({});
EmptyTimeline.args = {
  rows: [],
  tasks: {},
  startDate: new Date(2024, 0, 1),
  endDate: new Date(2024, 2, 31),
  viewMode: 'week',
  onTaskUpdate: () => {},
  onTaskMove: () => {},
};
EmptyTimeline.storyName = 'Empty Timeline';

export const LargeDataset = Template.bind({});
LargeDataset.args = {
  rows: Array.from({ length: 20 }, (_, i) => ({
    id: `row-${i}`,
    label: `Resource ${i + 1}`,
    tasks: [`task-${i}-1`, `task-${i}-2`],
  })),
  tasks: Object.fromEntries(
    Array.from({ length: 40 }, (_, i) => [
      `task-${Math.floor(i / 2)}-${(i % 2) + 1}`,
      {
        id: `task-${Math.floor(i / 2)}-${(i % 2) + 1}`,
        rowId: `row-${Math.floor(i / 2)}`,
        title: `Task ${i + 1}`,
        startDate: new Date(2024, 0, 1 + i * 2),
        endDate: new Date(2024, 0, 3 + i * 2),
        progress: Math.floor(Math.random() * 100),
        color: ['blue', 'green', 'yellow', 'red', 'purple'][i % 5],
        assignee: `User ${i % 5 + 1}`,
        isMilestone: i % 10 === 0,
        dependencies: [],
      },
    ])
  ),
  startDate: new Date(2024, 0, 1),
  endDate: new Date(2024, 11, 31),
  viewMode: 'month',
  onTaskUpdate: () => {},
  onTaskMove: () => {},
};
LargeDataset.storyName = 'Large Dataset (Performance Test)';
