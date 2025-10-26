import React, { useState, useCallback } from 'react';
import { DndContext, DragEndEvent, DragStartEvent, DragOverlay } from '@dnd-kit/core';
import { TimelineViewProps } from '@/types/timeline.types';
import { TimelineGrid } from './TimelineGrid';
import { TimelineRow } from './TimelineRow';
import { TaskDetailSidebar } from './TaskDetailSidebar';
import { TaskBar } from './TaskBar';
import { useTimeline } from '@/hooks/useTimeline';
import { calculateDateFromPosition, getPixelsPerDay } from '@/utils/position.utils';

export const TimelineView: React.FC<TimelineViewProps> = ({
  rows,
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
  const timelineState = useTimeline();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [draggedTask, setDraggedTask] = useState<any>(null);

  const pixelsPerDay = getPixelsPerDay(viewMode);

  const handleTaskClick = useCallback((task: any) => {
    setSelectedTask(task);
    setSidebarOpen(true);
    onTaskClick?.(task);
  }, [onTaskClick]);

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const taskId = event.active.id as string;
    const task = tasks[taskId];
    if (task) {
      setDraggedTask(task);
      timelineState.startDrag({
        taskId,
        originalStartDate: task.startDate,
        originalEndDate: task.endDate,
        dragType: 'move',
      });
    }
  }, [tasks, timelineState]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, delta } = event;
    const taskId = active.id as string;

    if (delta.x !== 0) {
      const task = tasks[taskId];
      if (task) {
        const newStartDate = calculateDateFromPosition(
          Math.max(0, (task.startDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24) * pixelsPerDay + delta.x),
          startDate,
          pixelsPerDay
        );

        const duration = (task.endDate.getTime() - task.startDate.getTime()) / (1000 * 60 * 60 * 24);
        const newEndDate = new Date(newStartDate.getTime() + duration * 24 * 60 * 60 * 1000);

        onTaskMove?.(taskId, task.rowId, newStartDate);
      }
    }

    setDraggedTask(null);
    timelineState.endDrag();
  }, [tasks, startDate, pixelsPerDay, onTaskMove, timelineState]);

  const handleTaskUpdate = useCallback((taskId: string, updates: any) => {
    onTaskUpdate?.(taskId, updates);
  }, [onTaskUpdate]);

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="relative h-full">
        {/* Timeline Grid */}
        <TimelineGrid
          startDate={startDate}
          endDate={endDate}
          viewMode={viewMode}
        >
          {/* Timeline Rows */}
          <div className="divide-y divide-gray-100">
            {rows.map((row, idx) => (
              <TimelineRow
                key={row.id}
                row={row}
                tasks={tasks}
                rowIndex={idx}
                startDate={startDate}
                endDate={endDate}
                viewMode={viewMode}
                onTaskClick={handleTaskClick}
              />
            ))}
          </div>
        </TimelineGrid>

        {/* Current Date Indicator */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-20 pointer-events-none"
          style={{
            left: `${52 + ((new Date().getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) * pixelsPerDay}px`,
          }}
        >
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
        </div>

        {/* Drag Overlay */}
        <DragOverlay>
          {draggedTask ? (
            <TaskBar
              task={draggedTask}
              position={{ left: 0, width: 100, top: 0, height: 32 }}
              onDragStart={() => {}}
              onDragEnd={() => {}}
              onClick={() => {}}
            />
          ) : null}
        </DragOverlay>

        {/* Task Detail Sidebar */}
        <TaskDetailSidebar
          task={selectedTask}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onUpdate={handleTaskUpdate}
        />
      </div>
    </DndContext>
  );
};
