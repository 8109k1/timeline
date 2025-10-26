import { TimelineTask } from '@/types/timeline.types';

export interface DependencyLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  fromTaskId: string;
  toTaskId: string;
}

/**
 * Calculate dependency line coordinates
 */
export const calculateDependencyLine = (
  fromTask: TimelineTask,
  toTask: TimelineTask,
  fromPosition: { left: number; width: number; top: number },
  toPosition: { left: number; width: number; top: number }
): DependencyLine => {
  // Start from end of predecessor task
  const x1 = fromPosition.left + fromPosition.width;
  const y1 = fromPosition.top + 16; // middle of task bar
  // End at start of dependent task
  const x2 = toPosition.left;
  const y2 = toPosition.top + 16;
  return {
    x1,
    y1,
    x2,
    y2,
    fromTaskId: fromTask.id,
    toTaskId: toTask.id,
  };
};

/**
 * Get all dependencies for a task
 */
export const getTaskDependencies = (
  taskId: string,
  tasks: Record<string, TimelineTask>
): string[] => {
  const task = tasks[taskId];
  return task?.dependencies || [];
};

/**
 * Get all tasks that depend on this task
 */
export const getDependentTasks = (
  taskId: string,
  tasks: Record<string, TimelineTask>
): string[] => {
  return Object.values(tasks)
    .filter(task => task.dependencies?.includes(taskId))
    .map(task => task.id);
};

/**
 * Check if moving a task would create circular dependencies
 */
export const wouldCreateCircularDependency = (
  taskId: string,
  newDependencies: string[],
  tasks: Record<string, TimelineTask>
): boolean => {
  const visited = new Set<string>();
  const stack = new Set<string>();

  const hasCycle = (currentId: string): boolean => {
    if (stack.has(currentId)) return true;
    if (visited.has(currentId)) return false;

    visited.add(currentId);
    stack.add(currentId);

    const task = tasks[currentId];
    if (task?.dependencies) {
      for (const depId of task.dependencies) {
        if (hasCycle(depId)) return true;
      }
    }

    stack.delete(currentId);
    return false;
  };

  // Check if any of the new dependencies would create a cycle
  for (const depId of newDependencies) {
    if (hasCycle(depId)) return true;
  }

  return false;
};
