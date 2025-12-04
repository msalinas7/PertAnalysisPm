import dagre from 'dagre';

/**
 * Working time constants
 */
export const WORKING_HOURS_PER_DAY = 8;
export const WORKING_DAYS_PER_WEEK = 5;

/**
 * Calculate PERT expected duration using the three-point estimation formula
 * TE = (O + 4*M + P) / 6
 * 
 * @param {number} optimistic - Optimistic estimate in hours
 * @param {number} mostLikely - Most likely estimate in hours
 * @param {number} pessimistic - Pessimistic estimate in hours
 * @returns {number} Expected duration in hours
 */
export function calculateExpectedDuration(optimistic, mostLikely, pessimistic) {
  return (optimistic + 4 * mostLikely + pessimistic) / 6;
}

/**
 * Calculate PERT standard deviation (sigma)
 * σ = (P - O) / 6
 * 
 * @param {number} optimistic - Optimistic estimate in hours
 * @param {number} pessimistic - Pessimistic estimate in hours
 * @returns {number} Standard deviation in hours
 */
export function calculateStandardDeviation(optimistic, pessimistic) {
  return (pessimistic - optimistic) / 6;
}

/**
 * Calculate PERT variance
 * σ² = ((P - O) / 6)²
 * 
 * @param {number} optimistic - Optimistic estimate in hours
 * @param {number} pessimistic - Pessimistic estimate in hours
 * @returns {number} Variance in hours squared
 */
export function calculateVariance(optimistic, pessimistic) {
  const sigma = calculateStandardDeviation(optimistic, pessimistic);
  return sigma * sigma;
}

/**
 * Convert hours to working days (8 hours per day)
 * @param {number} hours - Duration in hours
 * @returns {number} Duration in working days
 */
export function hoursToWorkingDays(hours) {
  return hours / WORKING_HOURS_PER_DAY;
}

/**
 * Convert working days to working weeks (5 days per week)
 * @param {number} days - Duration in working days
 * @returns {number} Duration in working weeks
 */
export function workingDaysToWeeks(days) {
  return days / WORKING_DAYS_PER_WEEK;
}

/**
 * Convert hours to all time units
 * @param {number} hours - Duration in hours
 * @returns {Object} Duration in all units
 */
export function convertHoursToAllUnits(hours) {
  const workingDays = hoursToWorkingDays(hours);
  const workingWeeks = workingDaysToWeeks(workingDays);
  
  return {
    hours: Math.round(hours * 100) / 100,
    workingDays: Math.round(workingDays * 100) / 100,
    workingWeeks: Math.round(workingWeeks * 100) / 100,
  };
}

/**
 * Format duration for display
 * @param {number} hours - Duration in hours
 * @returns {string} Formatted duration string
 */
export function formatDuration(hours) {
  const { workingDays, workingWeeks } = convertHoursToAllUnits(hours);
  
  if (workingWeeks >= 1) {
    return `${workingWeeks.toFixed(1)}w`;
  }
  if (workingDays >= 1) {
    return `${workingDays.toFixed(1)}d`;
  }
  return `${hours.toFixed(1)}h`;
}

/**
 * Calculate PERT analysis for a set of tasks
 * All estimates are in working hours.
 * 
 * This includes:
 * - Expected duration (TE) using PERT formula: TE = (O + 4*M + P) / 6
 * - Early Start (ES) and Early Finish (EF) times in hours
 * - Late Start (LS) and Late Finish (LF) times in hours
 * - Slack/Float time in hours
 * - Critical Path identification
 * - Project duration in hours, working days, and working weeks
 */
export function calculatePERT(tasks) {
  if (!tasks || tasks.length === 0) {
    return {
      taskData: {},
      criticalPath: [],
      projectDuration: {
        hours: 0,
        workingDays: 0,
        workingWeeks: 0,
      },
      totalVariance: 0,
      standardDeviation: 0,
    };
  }

  // Create a map of tasks for easy lookup
  const taskMap = new Map();
  tasks.forEach(task => {
    const estimates = getTaskEstimates(task);
    const expectedDuration = calculateExpectedDuration(
      estimates.optimistic,
      estimates.mostLikely,
      estimates.pessimistic
    );
    const variance = calculateVariance(estimates.optimistic, estimates.pessimistic);
    const standardDeviation = calculateStandardDeviation(estimates.optimistic, estimates.pessimistic);
    
    taskMap.set(task.id, {
      ...task,
      optimistic: estimates.optimistic,
      mostLikely: estimates.mostLikely,
      pessimistic: estimates.pessimistic,
      expectedDuration, // in hours
      variance,
      standardDeviation,
      earlyStart: 0,
      earlyFinish: 0,
      lateStart: 0,
      lateFinish: 0,
      slack: 0,
    });
  });

  // Build adjacency list (dependencies)
  const dependents = new Map(); // task -> tasks that depend on it
  const dependencies = new Map(); // task -> tasks it depends on
  
  tasks.forEach(task => {
    if (!dependents.has(task.id)) {
      dependents.set(task.id, []);
    }
    if (!dependencies.has(task.id)) {
      dependencies.set(task.id, task.dependsOn || []);
    }
    
    (task.dependsOn || []).forEach(depId => {
      if (!dependents.has(depId)) {
        dependents.set(depId, []);
      }
      dependents.get(depId).push(task.id);
    });
  });

  // Topological sort for forward pass
  const sorted = topologicalSort(tasks, dependencies);
  
  // Forward pass - calculate Early Start and Early Finish (in hours)
  sorted.forEach(taskId => {
    const task = taskMap.get(taskId);
    const deps = dependencies.get(taskId) || [];
    
    if (deps.length === 0) {
      task.earlyStart = 0;
    } else {
      task.earlyStart = Math.max(
        ...deps.map(depId => {
          const depTask = taskMap.get(depId);
          return depTask ? depTask.earlyFinish : 0;
        })
      );
    }
    
    task.earlyFinish = task.earlyStart + task.expectedDuration;
  });

  // Find project duration in hours (maximum Early Finish)
  const projectDurationHours = Math.max(...Array.from(taskMap.values()).map(t => t.earlyFinish));

  // Backward pass - calculate Late Start and Late Finish (in hours)
  const reverseSorted = [...sorted].reverse();
  
  reverseSorted.forEach(taskId => {
    const task = taskMap.get(taskId);
    const deps = dependents.get(taskId) || [];
    
    if (deps.length === 0) {
      task.lateFinish = projectDurationHours;
    } else {
      task.lateFinish = Math.min(
        ...deps.map(depId => {
          const depTask = taskMap.get(depId);
          return depTask ? depTask.lateStart : projectDurationHours;
        })
      );
    }
    
    task.lateStart = task.lateFinish - task.expectedDuration;
    task.slack = task.lateStart - task.earlyStart;
  });

  // Identify Critical Path (tasks with zero or near-zero slack)
  const criticalPath = sorted.filter(taskId => {
    const task = taskMap.get(taskId);
    return Math.abs(task.slack) < 0.01; // Allow for floating point errors
  });

  // Calculate total variance for critical path (sum of variances)
  const criticalPathVariance = criticalPath.reduce((sum, taskId) => {
    const task = taskMap.get(taskId);
    return sum + task.variance;
  }, 0);

  // Convert to result format
  const taskData = {};
  taskMap.forEach((task, id) => {
    const durationUnits = convertHoursToAllUnits(task.expectedDuration);
    const slackUnits = convertHoursToAllUnits(task.slack);
    
    taskData[id] = {
      // Original estimates in hours
      optimistic: task.optimistic,
      mostLikely: task.mostLikely,
      pessimistic: task.pessimistic,
      
      // Calculated values in hours
      expectedDuration: task.expectedDuration,
      variance: task.variance,
      standardDeviation: task.standardDeviation,
      
      // Schedule times in hours
      earlyStart: task.earlyStart,
      earlyFinish: task.earlyFinish,
      lateStart: task.lateStart,
      lateFinish: task.lateFinish,
      slack: task.slack,
      
      // Converted units for display
      durationInDays: durationUnits.workingDays,
      durationInWeeks: durationUnits.workingWeeks,
      slackInDays: slackUnits.workingDays,
      slackInWeeks: slackUnits.workingWeeks,
      
      // Early/Late times in working days for display
      earlyStartDays: hoursToWorkingDays(task.earlyStart),
      earlyFinishDays: hoursToWorkingDays(task.earlyFinish),
      lateStartDays: hoursToWorkingDays(task.lateStart),
      lateFinishDays: hoursToWorkingDays(task.lateFinish),
      
      isCritical: Math.abs(task.slack) < 0.01,
    };
  });

  // Convert project duration to all units
  const projectDuration = convertHoursToAllUnits(projectDurationHours);

  return {
    taskData,
    criticalPath,
    projectDuration,
    totalVariance: Math.round(criticalPathVariance * 100) / 100,
    standardDeviation: Math.round(Math.sqrt(criticalPathVariance) * 100) / 100,
  };
}

/**
 * Get task estimates, using defaults if not provided
 * All values in working hours
 */
function getTaskEstimates(task) {
  // If explicit O, M, P estimates are provided, use them
  if (task.optimistic !== undefined && task.mostLikely !== undefined && task.pessimistic !== undefined) {
    return {
      optimistic: task.optimistic,
      mostLikely: task.mostLikely,
      pessimistic: task.pessimistic,
    };
  }
  
  // If only duration is provided (in days for backward compatibility), convert to hours
  if (task.duration !== undefined) {
    const durationHours = task.duration * WORKING_HOURS_PER_DAY;
    // Estimate O, M, P based on duration
    return {
      optimistic: durationHours * 0.75,  // 75% of expected
      mostLikely: durationHours,
      pessimistic: durationHours * 1.5,  // 150% of expected
    };
  }
  
  // Fall back to phase-based estimation (in hours)
  return estimateByPhase(task.phase);
}

/**
 * Estimate O, M, P based on task phase (in working hours)
 */
function estimateByPhase(phase) {
  const phaseEstimates = {
    'project management': { optimistic: 16, mostLikely: 24, pessimistic: 40 },
    'discovery': { optimistic: 24, mostLikely: 32, pessimistic: 48 },
    'design': { optimistic: 32, mostLikely: 40, pessimistic: 56 },
    'architecture & infrastructure': { optimistic: 32, mostLikely: 40, pessimistic: 64 },
    'backend development': { optimistic: 40, mostLikely: 56, pessimistic: 80 },
    'mobile development': { optimistic: 40, mostLikely: 56, pessimistic: 80 },
    'admin web development': { optimistic: 24, mostLikely: 32, pessimistic: 48 },
    'notifications & integration': { optimistic: 32, mostLikely: 40, pessimistic: 56 },
    'qa & testing': { optimistic: 32, mostLikely: 40, pessimistic: 64 },
    'deployment & handover': { optimistic: 24, mostLikely: 32, pessimistic: 48 },
    'post-mvp': { optimistic: 56, mostLikely: 72, pessimistic: 96 },
    // Legacy phases
    'planning': { optimistic: 16, mostLikely: 24, pessimistic: 40 },
    'development': { optimistic: 48, mostLikely: 64, pessimistic: 96 },
    'testing': { optimistic: 24, mostLikely: 32, pessimistic: 48 },
    'deployment': { optimistic: 12, mostLikely: 16, pessimistic: 24 },
  };
  
  const normalized = phase?.toLowerCase() || 'development';
  return phaseEstimates[normalized] || { optimistic: 24, mostLikely: 40, pessimistic: 64 };
}

/**
 * Topological sort using Kahn's algorithm
 */
function topologicalSort(tasks, dependencies) {
  const inDegree = new Map();
  const result = [];
  const queue = [];

  // Initialize in-degrees
  tasks.forEach(task => {
    const deps = dependencies.get(task.id) || [];
    inDegree.set(task.id, deps.length);
    if (deps.length === 0) {
      queue.push(task.id);
    }
  });

  while (queue.length > 0) {
    const taskId = queue.shift();
    result.push(taskId);

    // Find tasks that depend on this one
    tasks.forEach(task => {
      const deps = dependencies.get(task.id) || [];
      if (deps.includes(taskId)) {
        inDegree.set(task.id, inDegree.get(task.id) - 1);
        if (inDegree.get(task.id) === 0) {
          queue.push(task.id);
        }
      }
    });
  }

  // Check for cycles
  if (result.length !== tasks.length) {
    console.warn('Circular dependency detected in tasks');
    return tasks.map(t => t.id);
  }

  return result;
}

/**
 * Create React Flow nodes and edges from tasks and PERT results
 * @param {Array} tasks - Array of task objects
 * @param {Object} pertResults - PERT calculation results
 * @param {string} direction - Layout direction: 'LR' (left-right) or 'TB' (top-bottom)
 */
export function createNodesAndEdges(tasks, pertResults, direction = 'LR') {
  if (!tasks || tasks.length === 0) {
    return { nodes: [], edges: [] };
  }

  // Node dimensions - compact but readable
  const nodeWidth = 260;
  const nodeHeight = 240;

  // Calculate spacing based on number of tasks
  const taskCount = tasks.length;
  const isLargeProject = taskCount > 30;
  
  // Use dagre for automatic layout with optimized spacing
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ 
    rankdir: direction,
    // Separation between nodes at the same rank (vertical for LR, horizontal for TB)
    nodesep: isLargeProject ? 40 : 60,
    // Separation between ranks (horizontal for LR, vertical for TB)
    ranksep: isLargeProject ? 200 : 250,
    // Margins around the graph
    marginx: 80,
    marginy: 80,
    // Algorithm for ranking nodes
    ranker: 'network-simplex',
    // Alignment of nodes within ranks
    align: 'UL',
  });

  // Add nodes to dagre
  tasks.forEach(task => {
    dagreGraph.setNode(task.id, { width: nodeWidth, height: nodeHeight });
  });

  // Add edges to dagre
  tasks.forEach(task => {
    (task.dependsOn || []).forEach(depId => {
      dagreGraph.setEdge(depId, task.id);
    });
  });

  // Run the layout
  dagre.layout(dagreGraph);

  // Create React Flow nodes
  const nodes = tasks.map(task => {
    const nodeWithPosition = dagreGraph.node(task.id);
    const pertData = pertResults.taskData?.[task.id] || {};
    const isCritical = pertResults.criticalPath?.includes(task.id);

    return {
      id: task.id,
      type: 'taskNode',
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
      data: {
        ...task,
        ...pertData,
        isCritical,
      },
    };
  });

  // Create React Flow edges
  const edges = [];
  tasks.forEach(task => {
    (task.dependsOn || []).forEach(depId => {
      const isEdgeCritical = 
        pertResults.criticalPath?.includes(depId) && 
        pertResults.criticalPath?.includes(task.id);

      edges.push({
        id: `${depId}-${task.id}`,
        source: depId,
        target: task.id,
        type: 'smoothstep',
        animated: isEdgeCritical,
        className: isEdgeCritical ? 'critical' : '',
        style: {
          stroke: isEdgeCritical ? '#f43f5e' : 'rgba(99, 102, 241, 0.5)',
          strokeWidth: isEdgeCritical ? 3 : 2,
        },
        markerEnd: {
          type: 'arrowclosed',
          color: isEdgeCritical ? '#f43f5e' : '#6366f1',
        },
      });
    });
  });

  return { nodes, edges };
}
