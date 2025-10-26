import { useState, useCallback } from 'react';
import { TimelineState, TimelineActions, DragData } from '@/types/timeline.types';

export const useTimeline = (initialDate: Date = new Date()): TimelineState & TimelineActions => {
  const [state, setState] = useState<TimelineState>({
    viewMode: 'week',
    zoom: 1,
    currentDate: initialDate,
    selectedTaskId: undefined,
    isDragging: false,
    dragData: undefined,
  });

  const setViewMode = useCallback((mode: 'day' | 'week' | 'month') => {
    setState(prev => ({ ...prev, viewMode: mode }));
  }, []);

  const setZoom = useCallback((zoom: number) => {
    setState(prev => ({ ...prev, zoom: Math.max(0.5, Math.min(2, zoom)) }));
  }, []);

  const setCurrentDate = useCallback((date: Date) => {
    setState(prev => ({ ...prev, currentDate: date }));
  }, []);

  const selectTask = useCallback((taskId?: string) => {
    setState(prev => ({ ...prev, selectedTaskId: taskId }));
  }, []);

  const startDrag = useCallback((data: DragData) => {
    setState(prev => ({
      ...prev,
      isDragging: true,
      dragData: data,
    }));
  }, []);

  const endDrag = useCallback(() => {
    setState(prev => ({
      ...prev,
      isDragging: false,
      dragData: undefined,
    }));
  }, []);

  return {
    ...state,
    setViewMode,
    setZoom,
    setCurrentDate,
    selectTask,
    startDrag,
    endDrag,
  };
};
