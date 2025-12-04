import React from 'react';

const phases = [
  { name: 'Project Management', color: '#6366f1' },
  { name: 'Discovery', color: '#8b5cf6' },
  { name: 'Design', color: '#a855f7' },
  { name: 'Architecture', color: '#ec4899' },
  { name: 'Backend Dev', color: '#22d3ee' },
  { name: 'Mobile Dev', color: '#06b6d4' },
  { name: 'Admin Web', color: '#14b8a6' },
  { name: 'Integrations', color: '#f59e0b' },
  { name: 'QA & Testing', color: '#f97316' },
  { name: 'Deployment', color: '#10b981' },
  { name: 'Post-MVP', color: '#64748b' },
];

function Legend() {
  return (
    <div className="legend">
      <h4 className="legend-title">Project Phases</h4>
      <div className="legend-items">
        {phases.map((phase) => (
          <div key={phase.name} className="legend-item">
            <div 
              className="legend-color"
              style={{ background: phase.color }}
            />
            <span>{phase.name}</span>
          </div>
        ))}
        <div className="legend-item" style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--border-color)' }}>
          <div 
            className="legend-color"
            style={{ 
              background: '#f43f5e',
              boxShadow: '0 0 8px #f43f5e'
            }}
          />
          <span>Critical Path</span>
        </div>
      </div>
      
      {/* PERT Formula Legend */}
      <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
        <div className="legend-title" style={{ marginBottom: '8px' }}>PERT Formula</div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div><strong style={{ color: 'var(--accent-emerald)' }}>O</strong> = Optimistic</div>
          <div><strong style={{ color: 'var(--accent-cyan)' }}>M</strong> = Most Likely</div>
          <div><strong style={{ color: 'var(--accent-rose)' }}>P</strong> = Pessimistic</div>
          <div style={{ marginTop: '6px', fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)' }}>
            TE = (O + 4M + P) / 6
          </div>
        </div>
      </div>
      
      {/* Working Time Legend */}
      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
        <div className="legend-title" style={{ marginBottom: '8px' }}>Working Time</div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div>1 day = 8 hours</div>
          <div>1 week = 5 days</div>
        </div>
      </div>
    </div>
  );
}

export default Legend;
