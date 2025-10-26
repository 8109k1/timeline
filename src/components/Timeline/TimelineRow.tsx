import React, { useMemo } from 'react';
import { TimelineRow as TimelineRowType, TimelineTask, TimelineViewProps } from '@/types/timeline.types';
import { TaskBar } from './TaskBar';
import { DependencyLine } from './DependencyLine';
import { calculatePosition, calculateDuration, getPixelsPerDay } from '@/utils/position.utils';
import { getTaskDependencies, calculateDependencyLine } from '@/utils/dependency.utils';

interface TimelineRowProps extends Omit<TimelineViewProps, 'rows'> {
  row: TimelineRowType;
  rowIndex: number;
}

export const TimelineRow: React.FC<TimelineRowProps> = ({
  row,
  tasks,
  startDate,
  endDate,
  viewMode,
  onTaskUpdate,
  onTaskMove,
  onTaskResize,
  onTaskClick,
  onDependencyCreate,
  onDependencyRemove,
}) => {
  const pixelsPerDay = getPixelsPerDay(viewMode);

  const taskPositions = useMemo(() => {
    const positions: Record<string, { left: number; width: number; top: number }> = {};

    row.tasks.forEach((taskId, index) => {
      const task = tasks[taskId];
      if (task) {
        positions[taskId] = {
          left: calculatePosition(task.startDate, startDate, pixelsPerDay),
          width: calculateDuration(task.startDate, task.endDate, pixelsPerDay),
          top: index * 40 + 8, // Stack tasks vertically with 8px margin
        };
      }
    });

    return positions;
  }, [row.tasks, tasks, startDate, pixelsPerDay]);

  const dependencyLines = useMemo(() => {
    const lines: Array<{
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      fromTaskId: string;
      toTaskId: string;
    }> = [];

    row.tasks.forEach(taskId => {
      const task = tasks[taskId];
      if (task?.dependencies) {
        task.dependencies.forEach(depId => {
          if (taskPositions[taskId] && taskPositions[depId]) {
            const line = calculateDependencyLine(
              tasks[depId],
              task,
              taskPositions[depId],
              taskPositions[taskId]
            );
            lines.push(line);
          }
        });
      }
    });

    return lines;
  }, [row.tasks, tasks, taskPositions]);

  return (
    <div className="relative border-b border-gray-100 last:border-b-0">
      {/* Row header */}
      <div className="absolute left-0 top-0 w-52 bg-white border-r border-gray-200 p-4 z-10">
        <div className="font-medium text-gray-900">{row.label}</div>
        <div className="text-sm text-gray-500">{row.tasks.length} tasks</div>
      </div>

      {/* Timeline area */}
      <div className="ml-52 relative min-h-[80px]">
        {/* Dependency lines */}
        <svg className="absolute inset-0 pointer-events-none z-0" style={{ height: '100%' }}>
          {dependencyLines.map((line, index) => (
            <DependencyLine
              key={`${line.fromTaskId}-${line.toTaskId}-${index}`}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
            />
          ))}
        </svg>

        {/* Tasks */}
        {row.tasks.map(taskId => {
          const task = tasks[taskId];
          const position = taskPositions[taskId];

          if (!task || !position) return null;

          return (
            <TaskBar
              key={taskId}
              task={task}
              position={position}
              onDragStart={() => {}}
              onDragEnd={() => {}}
              onClick={() => onTaskClick?.(task)}
            />
          );
        })}
      </div>
    </div>
  );
};
