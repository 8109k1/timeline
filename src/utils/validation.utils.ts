import { TimelineTask } from '@/types/timeline.types';

/**
 * Validate task dates
 */
export const validateTaskDates = (task: Partial<TimelineTask>): string[] => {
  const errors: string[] = [];

  if (!task.startDate) {
    errors.push('Start date is required');
  }

  if (!task.endDate) {
    errors.push('End date is required');
  }

  if (task.startDate && task.endDate && task.startDate > task.endDate) {
    errors.push('Start date cannot be after end date');
  }

  if (task.progress !== undefined && (task.progress < 0 || task.progress > 100)) {
    errors.push('Progress must be between 0 and 100');
  }

  return errors;
};

/**
 * Validate timeline data
 */
export const validateTimelineData = (
  rows: any[],
  tasks: Record<string, any>
): string[] => {
  const errors: string[] = [];

  // Check for duplicate task IDs
  const taskIds = new Set<string>();
  for (const task of Object.values(tasks)) {
    if (taskIds.has(task.id)) {
      errors.push(`Duplicate task ID: ${task.id}`);
    }
    taskIds.add(task.id);
  }

  // Check for invalid task references in rows
  for (const row of rows) {
    for (const taskId of row.tasks || []) {
      if (!tasks[taskId]) {
        errors.push(`Row "${row.label}" references non-existent task: ${taskId}`);
      }
    }
  }

  // Check for circular dependencies
  const visited = new Set<string>();
  const stack = new Set<string>();

  const hasCycle = (taskId: string): boolean => {
    if (stack.has(taskId)) return true;
    if (visited.has(taskId)) return false;

    visited.add(taskId);
    stack.add(taskId);

    const task = tasks[taskId];
    if (task?.dependencies) {
      for (const depId of task.dependencies) {
        if (hasCycle(depId)) return true;
      }
    }

    stack.delete(taskId);
    return false;
  };

  for (const taskId of Object.keys(tasks)) {
    if (hasCycle(taskId)) {
      errors.push(`Circular dependency detected involving task: ${taskId}`);
      break;
    }
  }

  return errors;
};

/**
 * Sanitize task data
 */
export const sanitizeTaskData = (task: any): TimelineTask => {
  return {
    id: String(task.id || ''),
    title: String(task.title || ''),
    startDate: task.startDate instanceof Date ? task.startDate : new Date(task.startDate || Date.now()),
    endDate: task.endDate instanceof Date ? task.endDate : new Date(task.endDate || Date.now()),
    progress: Math.max(0, Math.min(100, Number(task.progress) || 0)),
    assignee: task.assignee ? String(task.assignee) : undefined,
    rowId: String(task.rowId || ''),
    dependencies: Array.isArray(task.dependencies) ? task.dependencies.map(String) : [],
    color: task.color ? String(task.color) : undefined,
    isMilestone: Boolean(task.isMilestone),
  };
};
