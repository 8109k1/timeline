import React from 'react'
import { TimelineView } from '@/components/Timeline/TimelineView'
import { sampleRows, sampleTasks } from '@/components/Timeline/sample.data'

export default function App(){
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Timeline Component - Dev Preview</h1>
      <div className="border rounded-lg shadow-lg overflow-hidden">
        <TimelineView
          rows={sampleRows}
          tasks={sampleTasks}
          startDate={new Date(2024,0,1)}
          endDate={new Date(2024,2,31)}
          viewMode="week"
          onTaskUpdate={()=>{}}
          onTaskMove={()=>{}}
        />
      </div>
    </div>
  )
}
