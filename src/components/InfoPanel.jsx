import React, { useState } from 'react';

function InfoPanel({ pertResults, stats }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { projectDuration, totalVariance, standardDeviation } = pertResults;
  
  return (
    <div className={`info-panel ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="info-panel-header" onClick={() => setIsCollapsed(!isCollapsed)}>
        <h3 className="info-panel-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          PERT Analysis
        </h3>
        <button className="info-panel-toggle">
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            style={{ transform: isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>
      
      {!isCollapsed && (
        <div className="info-panel-content">
          <div className="info-stats">
            {/* Project Duration Section */}
            <div className="info-section">
              <div className="info-section-title">Project Duration</div>
              
              <div className="info-stat highlight">
                <span className="info-stat-label">Total Hours</span>
                <span className="info-stat-value">{projectDuration?.hours || 0}h</span>
              </div>
              
              <div className="info-stat">
                <span className="info-stat-label">Working Days</span>
                <span className="info-stat-value">
                  {projectDuration?.workingDays || 0}d
                  <span className="info-stat-note">(8h/day)</span>
                </span>
              </div>
              
              <div className="info-stat">
                <span className="info-stat-label">Working Weeks</span>
                <span className="info-stat-value">
                  {projectDuration?.workingWeeks || 0}w
                  <span className="info-stat-note">(5d/wk)</span>
                </span>
              </div>
            </div>
            
            {/* Statistics Section */}
            <div className="info-section">
              <div className="info-section-title">Statistics</div>
              
              <div className="info-stat">
                <span className="info-stat-label">Critical Tasks</span>
                <span className="info-stat-value critical">
                  {pertResults.criticalPath?.length || 0}
                </span>
              </div>
              
              <div className="info-stat">
                <span className="info-stat-label">Total Tasks</span>
                <span className="info-stat-value">{stats.totalTasks}</span>
              </div>
              
              <div className="info-stat">
                <span className="info-stat-label">Project Phases</span>
                <span className="info-stat-value">{stats.phases}</span>
              </div>
            </div>
            
            {/* PERT Analysis Section */}
            <div className="info-section">
              <div className="info-section-title">Uncertainty Analysis</div>
              
              <div className="info-stat">
                <span className="info-stat-label">Variance (σ²)</span>
                <span className="info-stat-value">{totalVariance || 0}h²</span>
              </div>
              
              <div className="info-stat">
                <span className="info-stat-label">Std. Deviation (σ)</span>
                <span className="info-stat-value">{standardDeviation || 0}h</span>
              </div>
              
              <div className="info-stat-note-block">
                <div>Probable range (±1σ):</div>
                <div className="range-values">
                  <span>{((projectDuration?.hours || 0) - (standardDeviation || 0)).toFixed(1)}h</span>
                  <span>—</span>
                  <span>{((projectDuration?.hours || 0) + (standardDeviation || 0)).toFixed(1)}h</span>
                </div>
              </div>
            </div>
            
            {/* Critical Path */}
            {pertResults.criticalPath && pertResults.criticalPath.length > 0 && (
              <div className="info-section critical-path-section">
                <div className="info-section-title">Critical Path</div>
                <div className="critical-path-tasks">
                  {pertResults.criticalPath.map((taskId, index) => (
                    <React.Fragment key={taskId}>
                      <span className="critical-task-badge">
                        {taskId}
                      </span>
                      {index < pertResults.criticalPath.length - 1 && (
                        <span className="critical-path-arrow">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default InfoPanel;
