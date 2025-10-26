import React, { useState } from 'react';
import { TimelineTask, TaskPosition } from '@/types/timeline.types';

interface TaskBarProps {
  task: TimelineTask;
  position: TaskPosition;
  onDragStart: (taskId: string) => void;
  onDragEnd: (taskId: string, newPosition: TaskPosition) => void;
  onClick: (task: TimelineTask) => void;
}

export const TaskBar: React.FC<TaskBarProps> = ({
  task,
  position,
  onDragStart,
  onDragEnd,
  onClick,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    onDragStart(task.id);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      onDragEnd(task.id, position);
    }
    if (isResizing) {
      setIsResizing(false);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(task);
  };

  const progressWidth = `${task.progress}%`;
  const isMilestone = task.isMilestone;

  return (
    <div
      className={`
        absolute rounded-md border-2 cursor-pointer select-none transition-all duration-200
        ${isDragging ? 'z-50 shadow-lg scale-105' : 'z-10 hover:shadow-md'}
        ${task.color ? `border-${task.color}-500 bg-${task.color}-100` : 'border-blue-500 bg-blue-100'}
        ${isMilestone ? 'w-4 h-4 rounded-full' : 'min-w-[60px] h-8'}
      `}
      style={{
        left: position.left,
        top: position.top,
        width: isMilestone ? 16 : position.width,
        height: isMilestone ? 16 : position.height,
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`${task.title} - ${task.progress}% complete`}
    >
      {!isMilestone && (
        <>
          {/* Progress bar */}
          <div
            className="absolute top-0 left-0 h-full rounded-md opacity-80"
            style={{
              width: progressWidth,
              backgroundColor: task.color ? `var(--color-${task.color}-500)` : '#3b82f6',
            }}
          />

          {/* Task content */}
          <div className="relative z-10 flex items-center justify-between h-full px-2 text-xs font-medium text-gray-700">
            <span className="truncate flex-1">{task.title}</span>
            {task.assignee && (
              <span className="ml-1 text-gray-500 truncate max-w-[40px]">
                {task.assignee}
              </span>
            )}
          </div>

          {/* Resize handle */}
          <div
            className="absolute right-0 top-0 bottom-0 w-2 cursor-ew-resize hover:bg-gray-400/50"
            onMouseDown={(e) => {
              e.stopPropagation();
              setIsResizing(true);
            }}
          />
        </>
      )}

      {isMilestone && (
        <div className="w-full h-full rounded-full border-2 border-white shadow-sm" />
      )}
    </div>
  );
};
