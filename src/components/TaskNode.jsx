import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';

const phaseColors = {
  'project management': { bg: 'rgba(99, 102, 241, 0.2)', color: '#6366f1' },
  'discovery': { bg: 'rgba(139, 92, 246, 0.2)', color: '#8b5cf6' },
  'design': { bg: 'rgba(168, 85, 247, 0.2)', color: '#a855f7' },
  'architecture & infrastructure': { bg: 'rgba(236, 72, 153, 0.2)', color: '#ec4899' },
  'backend development': { bg: 'rgba(34, 211, 238, 0.2)', color: '#22d3ee' },
  'mobile development': { bg: 'rgba(6, 182, 212, 0.2)', color: '#06b6d4' },
  'admin web development': { bg: 'rgba(20, 184, 166, 0.2)', color: '#14b8a6' },
  'notifications & integration': { bg: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' },
  'qa & testing': { bg: 'rgba(249, 115, 22, 0.2)', color: '#f97316' },
  'deployment & handover': { bg: 'rgba(16, 185, 129, 0.2)', color: '#10b981' },
  'post-mvp': { bg: 'rgba(100, 116, 139, 0.2)', color: '#64748b' },
  // Legacy phases
  'planning': { bg: 'rgba(99, 102, 241, 0.2)', color: '#6366f1' },
  'development': { bg: 'rgba(34, 211, 238, 0.2)', color: '#22d3ee' },
  'testing': { bg: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' },
  'deployment': { bg: 'rgba(16, 185, 129, 0.2)', color: '#10b981' },
};

const TaskNode = memo(({ data }) => {
  const {
    id,
    name,
    phase,
    // PERT estimates in hours
    optimistic = 0,
    mostLikely = 0,
    pessimistic = 0,
    expectedDuration = 0,
    // Converted values for display
    durationInDays = 0,
    slackInDays = 0,
    earlyStartDays = 0,
    earlyFinishDays = 0,
    lateStartDays = 0,
    lateFinishDays = 0,
    isCritical = false,
  } = data;

  const phaseStyle = phaseColors[phase?.toLowerCase()] || phaseColors.planning;

  // Format number for display
  const fmt = (num) => Number(num).toFixed(1);

  return (
    <div className={`pert-node ${isCritical ? 'critical' : ''}`}>
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: '#6366f1',
          width: 10,
          height: 10,
          border: '2px solid #1a1a2e',
        }}
      />
      
      <div className="node-header">
        <span className="node-id">{id}</span>
        <span 
          className="node-phase-badge"
          style={{ 
            background: phaseStyle.bg, 
            color: phaseStyle.color 
          }}
        >
          {phase}
        </span>
      </div>
      
      <div className="node-body">
        <div className="node-name">{name}</div>
        
        {/* PERT Estimates Row */}
        <div className="node-estimates">
          <div className="estimate-box optimistic">
            <div className="estimate-label">O</div>
            <div className="estimate-value">{fmt(optimistic)}h</div>
          </div>
          <div className="estimate-box most-likely">
            <div className="estimate-label">M</div>
            <div className="estimate-value">{fmt(mostLikely)}h</div>
          </div>
          <div className="estimate-box pessimistic">
            <div className="estimate-label">P</div>
            <div className="estimate-value">{fmt(pessimistic)}h</div>
          </div>
          <div className="estimate-box expected">
            <div className="estimate-label">TE</div>
            <div className="estimate-value">{fmt(expectedDuration)}h</div>
          </div>
        </div>
        
        {/* Schedule Times Grid */}
        <div className="node-times">
          <div className="time-box">
            <div className="time-label">ES</div>
            <div className="time-value">{fmt(earlyStartDays)}d</div>
          </div>
          <div className="time-box">
            <div className="time-label">EF</div>
            <div className="time-value">{fmt(earlyFinishDays)}d</div>
          </div>
          <div className="time-box">
            <div className="time-label">LS</div>
            <div className="time-value">{fmt(lateStartDays)}d</div>
          </div>
          <div className="time-box">
            <div className="time-label">LF</div>
            <div className="time-value">{fmt(lateFinishDays)}d</div>
          </div>
        </div>
      </div>
      
      <div className="node-footer">
        <div className="slack-indicator">
          <span className={`slack-dot ${isCritical ? 'critical' : 'normal'}`}></span>
          <span className="slack-text">
            {isCritical ? 'Critical' : `Slack: ${fmt(slackInDays)}d`}
          </span>
        </div>
        <span className="duration-badge">{fmt(durationInDays)}d</span>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: '#6366f1',
          width: 10,
          height: 10,
          border: '2px solid #1a1a2e',
        }}
      />
    </div>
  );
});

TaskNode.displayName = 'TaskNode';

export default TaskNode;
