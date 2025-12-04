import React, { useState, useCallback, useMemo, useRef } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';

import TaskNode from './components/TaskNode';
import Sidebar from './components/Sidebar';
import InfoPanel from './components/InfoPanel';
import Legend from './components/Legend';
import JsonEditorModal from './components/JsonEditorModal';
import { calculatePERT, createNodesAndEdges } from './utils/pertCalculations';
import { sampleProjectData } from './data/sampleData';

const nodeTypes = {
  taskNode: TaskNode,
};

function Flow({ projectData, setProjectData, showJsonEditor, setShowJsonEditor }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [layoutDirection, setLayoutDirection] = useState('LR'); // 'LR' or 'TB'
  const { fitView } = useReactFlow();

  // Calculate PERT and create diagram whenever data changes
  const pertResults = useMemo(() => {
    return calculatePERT(projectData.tasks);
  }, [projectData]);

  // Create nodes and edges from PERT results
  React.useEffect(() => {
    const { nodes: newNodes, edges: newEdges } = createNodesAndEdges(
      projectData.tasks,
      pertResults,
      layoutDirection
    );
    setNodes(newNodes);
    setEdges(newEdges);
    
    // Fit view after layout change
    setTimeout(() => {
      fitView({ padding: 0.1, duration: 300 });
    }, 50);
  }, [projectData, pertResults, layoutDirection, setNodes, setEdges, fitView]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleTaskSelect = useCallback((taskId) => {
    setSelectedTask(taskId);
  }, []);

  const handleUpdateProject = useCallback((newData) => {
    try {
      const parsed = typeof newData === 'string' ? JSON.parse(newData) : newData;
      setProjectData(parsed);
      setShowJsonEditor(false);
    } catch (error) {
      console.error('Invalid JSON:', error);
    }
  }, [setProjectData, setShowJsonEditor]);

  const handleFitView = useCallback(() => {
    fitView({ padding: 0.1, duration: 300 });
  }, [fitView]);

  const toggleLayoutDirection = useCallback(() => {
    setLayoutDirection(prev => prev === 'LR' ? 'TB' : 'LR');
  }, []);

  // Calculate summary statistics
  const stats = useMemo(() => {
    const totalTasks = projectData.tasks.length;
    const criticalPathTasks = pertResults.criticalPath?.length || 0;
    const projectDuration = pertResults.projectDuration || { hours: 0, workingDays: 0, workingWeeks: 0 };
    const phases = [...new Set(projectData.tasks.map(t => t.phase))].length;
    
    return {
      totalTasks,
      criticalPathTasks,
      projectDuration,
      phases,
    };
  }, [projectData, pertResults]);

  return (
    <>
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="5" cy="12" r="3" />
                <circle cx="19" cy="12" r="3" />
                <circle cx="12" cy="5" r="3" />
                <circle cx="12" cy="19" r="3" />
                <path d="M8 12h8M12 8v8" />
              </svg>
            </div>
            <span className="logo-text">PERT Visualizer</span>
          </div>
          
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-value">{stats.totalTasks}</span>
              <span className="stat-label">Tasks</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.phases}</span>
              <span className="stat-label">Phases</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.projectDuration.hours}h</span>
              <span className="stat-label">Hours</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.projectDuration.workingDays}d</span>
              <span className="stat-label">Days (8h)</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.projectDuration.workingWeeks}w</span>
              <span className="stat-label">Weeks (5d)</span>
            </div>
          </div>
        </div>
        
        <div className="header-actions">
          <button 
            className="btn btn-secondary"
            onClick={toggleLayoutDirection}
            title={layoutDirection === 'LR' ? 'Switch to Vertical Layout' : 'Switch to Horizontal Layout'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {layoutDirection === 'LR' ? (
                // Vertical layout icon
                <>
                  <rect x="4" y="3" width="16" height="4" rx="1" />
                  <rect x="4" y="10" width="16" height="4" rx="1" />
                  <rect x="4" y="17" width="16" height="4" rx="1" />
                </>
              ) : (
                // Horizontal layout icon
                <>
                  <rect x="3" y="4" width="4" height="16" rx="1" />
                  <rect x="10" y="4" width="4" height="16" rx="1" />
                  <rect x="17" y="4" width="4" height="16" rx="1" />
                </>
              )}
            </svg>
            {layoutDirection === 'LR' ? 'Vertical' : 'Horizontal'}
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setShowJsonEditor(true)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            Edit JSON
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleFitView}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            Fit View
          </button>
        </div>
      </header>
      
      <main className="main-content">
        <Sidebar 
          tasks={projectData.tasks}
          pertResults={pertResults}
          selectedTask={selectedTask}
          onTaskSelect={handleTaskSelect}
        />
        
        <div className="diagram-container">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.1 }}
            minZoom={0.1}
            maxZoom={2}
            defaultEdgeOptions={{
              type: 'smoothstep',
              animated: false,
              style: { strokeWidth: 2 },
            }}
          >
            <Background 
              variant="dots" 
              gap={20} 
              size={1}
              color="rgba(99, 102, 241, 0.3)"
            />
            <Controls />
            <MiniMap 
              nodeColor={(node) => {
                if (node.data?.isCritical) return '#f43f5e';
                return '#6366f1';
              }}
              maskColor="rgba(0, 0, 0, 0.8)"
              style={{ background: 'var(--bg-secondary)' }}
            />
          </ReactFlow>
          
          <Legend />
          <InfoPanel pertResults={pertResults} stats={stats} />
        </div>
      </main>
      
      {showJsonEditor && (
        <JsonEditorModal
          data={projectData}
          onSave={handleUpdateProject}
          onClose={() => setShowJsonEditor(false)}
        />
      )}
    </>
  );
}

function App() {
  const [projectData, setProjectData] = useState(sampleProjectData);
  const [showJsonEditor, setShowJsonEditor] = useState(false);

  return (
    <div className="app-container">
      <ReactFlowProvider>
        <Flow 
          projectData={projectData}
          setProjectData={setProjectData}
          showJsonEditor={showJsonEditor}
          setShowJsonEditor={setShowJsonEditor}
        />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
