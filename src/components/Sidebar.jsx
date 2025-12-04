import React from 'react';

const phaseColors = {
  'project management': { bg: 'rgba(99, 102, 241, 0.2)', color: '#6366f1', border: '#6366f1' },
  'discovery': { bg: 'rgba(139, 92, 246, 0.2)', color: '#8b5cf6', border: '#8b5cf6' },
  'design': { bg: 'rgba(168, 85, 247, 0.2)', color: '#a855f7', border: '#a855f7' },
  'architecture & infrastructure': { bg: 'rgba(236, 72, 153, 0.2)', color: '#ec4899', border: '#ec4899' },
  'backend development': { bg: 'rgba(34, 211, 238, 0.2)', color: '#22d3ee', border: '#22d3ee' },
  'mobile development': { bg: 'rgba(6, 182, 212, 0.2)', color: '#06b6d4', border: '#06b6d4' },
  'admin web development': { bg: 'rgba(20, 184, 166, 0.2)', color: '#14b8a6', border: '#14b8a6' },
  'notifications & integration': { bg: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', border: '#f59e0b' },
  'qa & testing': { bg: 'rgba(249, 115, 22, 0.2)', color: '#f97316', border: '#f97316' },
  'deployment & handover': { bg: 'rgba(16, 185, 129, 0.2)', color: '#10b981', border: '#10b981' },
  'post-mvp': { bg: 'rgba(100, 116, 139, 0.2)', color: '#64748b', border: '#64748b' },
  // Legacy phases
  'planning': { bg: 'rgba(99, 102, 241, 0.2)', color: '#6366f1', border: '#6366f1' },
  'development': { bg: 'rgba(34, 211, 238, 0.2)', color: '#22d3ee', border: '#22d3ee' },
  'testing': { bg: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', border: '#f59e0b' },
  'deployment': { bg: 'rgba(16, 185, 129, 0.2)', color: '#10b981', border: '#10b981' },
};

function Sidebar({ tasks, pertResults, selectedTask, onTaskSelect }) {
  const getTaskPertData = (taskId) => {
    return pertResults.taskData?.[taskId] || {};
  };

  const isTaskCritical = (taskId) => {
    return pertResults.criticalPath?.includes(taskId) || false;
  };

  // Format number for display
  const fmt = (num) => Number(num || 0).toFixed(1);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Task List</h2>
        <div className="sidebar-subtitle">
          Estimates in working hours (8h/day)
        </div>
      </div>
      
      <div className="sidebar-content">
        <div className="task-list">
          {tasks.map((task) => {
            const pertData = getTaskPertData(task.id);
            const isCritical = isTaskCritical(task.id);
            const phaseStyle = phaseColors[task.phase?.toLowerCase()] || phaseColors.planning;
            
            return (
              <div
                key={task.id}
                className={`task-item ${selectedTask === task.id ? 'selected' : ''}`}
                style={{ '--task-color': phaseStyle.border }}
                onClick={() => onTaskSelect(task.id)}
              >
                <div className="task-header">
                  <span className="task-id">{task.id}</span>
                  <span 
                    className="task-phase"
                    style={{ 
                      '--phase-bg': phaseStyle.bg,
                      '--phase-color': phaseStyle.color,
                      background: phaseStyle.bg,
                      color: phaseStyle.color,
                    }}
                  >
                    {task.phase}
                  </span>
                </div>
                
                <div className="task-name">{task.name}</div>
                
                {task.description && (
                  <div className="task-description">{task.description}</div>
                )}
                
                {task.dependsOn && task.dependsOn.length > 0 && (
                  <div className="task-dependencies">
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginRight: '4px' }}>
                      Depends on:
                    </span>
                    {task.dependsOn.map((dep) => (
                      <span key={dep} className="dependency-badge">{dep}</span>
                    ))}
                  </div>
                )}
                
                {pertData.expectedDuration !== undefined && (
                  <>
                    {/* PERT Estimates */}
                    <div className="task-estimates">
                      <div className="estimate-mini">
                        <span className="estimate-mini-label">O:</span>
                        <span className="estimate-mini-value">{fmt(pertData.optimistic)}h</span>
                      </div>
                      <div className="estimate-mini">
                        <span className="estimate-mini-label">M:</span>
                        <span className="estimate-mini-value">{fmt(pertData.mostLikely)}h</span>
                      </div>
                      <div className="estimate-mini">
                        <span className="estimate-mini-label">P:</span>
                        <span className="estimate-mini-value">{fmt(pertData.pessimistic)}h</span>
                      </div>
                    </div>
                    
                    {/* Duration and Slack */}
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--border-color)'
                    }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px',
                        fontSize: '0.75rem',
                      }}>
                        <span 
                          style={{ 
                            width: '8px', 
                            height: '8px', 
                            borderRadius: '50%',
                            background: isCritical ? '#f43f5e' : '#10b981',
                            boxShadow: isCritical 
                              ? '0 0 8px #f43f5e' 
                              : '0 0 8px #10b981'
                          }}
                        />
                        <span style={{ color: 'var(--text-secondary)' }}>
                          {isCritical ? 'Critical Path' : `Slack: ${fmt(pertData.slackInDays)}d`}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
                        <span style={{ 
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          padding: '4px 10px',
                          background: 'rgba(34, 211, 238, 0.15)',
                          color: '#22d3ee',
                          borderRadius: '6px',
                          border: '1px solid rgba(34, 211, 238, 0.3)'
                        }}>
                          {fmt(pertData.expectedDuration)}h
                        </span>
                        <span style={{ 
                          fontSize: '0.65rem',
                          color: 'var(--text-muted)'
                        }}>
                          ({fmt(pertData.durationInDays)}d)
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
