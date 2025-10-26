import React from 'react';

interface DependencyLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const DependencyLine: React.FC<DependencyLineProps> = ({ x1, y1, x2, y2 }) => {
  // Create a curved path for the dependency line
  const midX = (x1 + x2) / 2;
  const pathData = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

  return (
    <g>
      {/* Main dependency line */}
      <path
        d={pathData}
        stroke="#6b7280"
        strokeWidth="2"
        fill="none"
        markerEnd="url(#arrowhead)"
        className="pointer-events-none"
      />

      {/* Arrow marker definition */}
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill="#6b7280"
          />
        </marker>
      </defs>
    </g>
  );
};
