import React, { useState } from 'react';

function JsonEditorModal({ data, onSave, onClose }) {
  const [jsonText, setJsonText] = useState(JSON.stringify(data, null, 2));
  const [error, setError] = useState(null);

  const handleSave = () => {
    try {
      const parsed = JSON.parse(jsonText);
      
      // Validate structure
      if (!parsed.tasks || !Array.isArray(parsed.tasks)) {
        throw new Error('JSON must contain a "tasks" array');
      }
      
      for (const task of parsed.tasks) {
        if (!task.id || !task.name) {
          throw new Error('Each task must have "id" and "name"');
        }
      }
      
      setError(null);
      onSave(parsed);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setJsonText(JSON.stringify(parsed, null, 2));
      setError(null);
    } catch (err) {
      setError('Invalid JSON: ' + err.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <h2 className="modal-title">Project JSON Editor</h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        
        <div className="modal-body">
          <div style={{ marginBottom: '16px' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Edit the project JSON. Estimates should be in <strong style={{ color: 'var(--accent-cyan)' }}>working hours</strong>.
            </p>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '12px',
              padding: '12px',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8rem',
              marginBottom: '12px'
            }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Required fields:</strong>
                <ul style={{ margin: '6px 0 0 16px', color: 'var(--text-secondary)' }}>
                  <li><code style={{ color: 'var(--accent-cyan)' }}>id</code> - Unique identifier</li>
                  <li><code style={{ color: 'var(--accent-cyan)' }}>name</code> - Task name</li>
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>PERT Estimates (hours):</strong>
                <ul style={{ margin: '6px 0 0 16px', color: 'var(--text-secondary)' }}>
                  <li><code style={{ color: 'var(--accent-emerald)' }}>optimistic</code> - Best case</li>
                  <li><code style={{ color: 'var(--accent-cyan)' }}>mostLikely</code> - Expected</li>
                  <li><code style={{ color: 'var(--accent-rose)' }}>pessimistic</code> - Worst case</li>
                </ul>
              </div>
            </div>
            
            <div style={{ 
              padding: '10px 12px',
              background: 'rgba(168, 85, 247, 0.1)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8rem'
            }}>
              <strong style={{ color: 'var(--accent-secondary)' }}>PERT Formula:</strong>
              <code style={{ 
                display: 'block', 
                marginTop: '4px',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)'
              }}>
                TE = (O + 4×M + P) / 6
              </code>
              <div style={{ marginTop: '6px', color: 'var(--text-muted)' }}>
                1 day = 8h | 1 week = 5 days = 40h
              </div>
            </div>
          </div>
          
          {error && (
            <div style={{
              padding: '12px 16px',
              background: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '16px',
              fontSize: '0.875rem',
              color: '#f43f5e'
            }}>
              {error}
            </div>
          )}
          
          <div className="form-group">
            <textarea
              className="form-textarea json-editor"
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              spellCheck={false}
              style={{ minHeight: '350px' }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button className="btn btn-secondary" onClick={handleFormat}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10H3M21 6H3M21 14H3M21 18H3" />
              </svg>
              Format
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JsonEditorModal;
