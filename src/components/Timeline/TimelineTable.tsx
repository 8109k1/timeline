import React from 'react';
import { TimelineViewProps } from '@/types/timeline.types';
import { TimelineGrid } from './TimelineGrid';
import { TimelineRow } from './TimelineRow';

export const TimelineTable: React.FC<TimelineViewProps> = ({
  rows,
  tasks,
  startDate,
  endDate,
  viewMode
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Table Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-b-2 border-gray-200 p-4">
        <h2 className="text-xl font-bold text-gray-800">Project Timeline</h2>
        <p className="text-sm text-gray-600 mt-1">
          {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()} • {viewMode} view
        </p>
      </div>

      {/* Timeline Grid */}
      <TimelineGrid startDate={startDate} endDate={endDate} viewMode={viewMode}>
        {/* Table Rows */}
        <div className="divide-y divide-gray-100">
          {rows.map((row, idx) => (
            <div key={row.id} className="flex">
              {/* Row Header */}
              <div className="w-52 bg-gradient-to-r from-blue-50 to-purple-50 border-r-2 border-gray-200 p-4 flex-shrink-0">
                <div className="font-semibold text-gray-800">{row.label}</div>
                <div className="text-sm text-gray-600 mt-1">{row.tasks.length} tasks</div>
              </div>

              {/* Timeline Row */}
              <div className="flex-1">
                <TimelineRow
                  row={row}
                  tasks={tasks}
                  rowIndex={idx}
                  startDate={startDate}
                  endDate={endDate}
                  viewMode={viewMode}
                />
              </div>
            </div>
          ))}
        </div>
      </TimelineGrid>
    </div>
  );
};

export default TimelineTable;
