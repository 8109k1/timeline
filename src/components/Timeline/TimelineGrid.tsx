import React from 'react';
import { TimelineViewProps } from '@/types/timeline.types';
import { generateTimeScale } from '@/utils/date.utils';
import { getColumnWidth } from '@/utils/position.utils';

interface TimelineGridProps extends Omit<TimelineViewProps, 'rows' | 'tasks' | 'onTaskUpdate' | 'onTaskMove'> {
  children: React.ReactNode;
}

export const TimelineGrid: React.FC<TimelineGridProps> = ({
  startDate,
  endDate,
  viewMode,
  children
}) => {
  const timeScale = generateTimeScale(startDate, endDate, viewMode);
  const columnWidth = getColumnWidth(viewMode);

  return (
    <div className="relative bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200">
        <div className="flex">
          {/* Row header spacer */}
          <div className="w-52 bg-gray-100 border-r border-gray-200 p-4 font-semibold text-gray-700">
            Resources
          </div>
          {/* Time headers */}
          <div className="flex overflow-x-auto">
            {timeScale.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 border-r border-gray-200 text-center py-2 px-1 text-sm font-medium text-gray-600"
                style={{ width: columnWidth }}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid content */}
      <div className="relative">
        {/* Vertical grid lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="flex">
            <div className="w-52"></div>
            <div className="flex">
              {timeScale.map((_, index) => (
                <div
                  key={index}
                  className="border-r border-gray-100"
                  style={{ width: columnWidth }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-0">
          {children}
        </div>
      </div>
    </div>
  );
};
