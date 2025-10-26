export interface TimelineTask {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  progress: number; // 0-100
  assignee?: string;
  rowId: string;
  dependencies?: string[];
  color?: string;
  isMilestone?: boolean;
}

export interface TimelineRow {
  id: string;
  label: string;
  avatar?: string;
  tasks: string[]; // task IDs
}

export interface TimelineViewProps {
  rows: TimelineRow[];
  tasks: Record<string, TimelineTask>;
  startDate: Date;
  endDate: Date;
  viewMode: 'day'|'week'|'month';
  onTaskUpdate?: (taskId: string, updates: Partial<TimelineTask>) => void;
  onTaskMove?: (taskId: string, newRowId: string, newStartDate: Date) => void;
  onTaskResize?: (taskId: string, newEndDate: Date) => void;
  onTaskClick?: (task: TimelineTask) => void;
  onDependencyCreate?: (fromTaskId: string, toTaskId: string) => void;
  onDependencyRemove?: (fromTaskId: string, toTaskId: string) => void;
}

export interface TaskPosition {
  left: number;
  width: number;
  top: number;
  height: number;
}

export interface DragData {
  taskId: string;
  originalStartDate: Date;
  originalEndDate: Date;
  dragType: 'move' | 'resize';
}

export interface TimelineState {
  viewMode: 'day' | 'week' | 'month';
  zoom: number;
  currentDate: Date;
  selectedTaskId?: string;
  isDragging: boolean;
  dragData?: DragData;
}

export interface TimelineActions {
  setViewMode: (mode: 'day' | 'week' | 'month') => void;
  setZoom: (zoom: number) => void;
  setCurrentDate: (date: Date) => void;
  selectTask: (taskId?: string) => void;
  startDrag: (data: DragData) => void;
  endDrag: () => void;
}
