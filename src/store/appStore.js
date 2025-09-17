import { create } from 'zustand';

const initialNodes = [
  {
    id: '1',
    type: 'input',
    position: { x: 250, y: 25 },
    data: { label: 'Start' },
  },
];

const initialEdges = [];

export const useAppStore = create((set, get) => ({
  // App state
  currentView: 'landing',
  user: null,
  
  // Workflow state
  workflows: [],
  currentWorkflow: null,
  nodes: initialNodes,
  edges: initialEdges,
  
  // UI state
  selectedNode: null,
  sidebarOpen: true,
  currentTab: 'tools',
  
  // Templates
  templates: [
    {
      id: 'template-1',
      name: 'Social Media Scheduler',
      description: 'Automatically post content across multiple platforms',
      nodes: [
        { id: '1', type: 'input', position: { x: 100, y: 50 }, data: { label: 'Content Input' } },
        { id: '2', type: 'default', position: { x: 300, y: 50 }, data: { label: 'Schedule Post' } },
        { id: '3', type: 'output', position: { x: 500, y: 50 }, data: { label: 'Post Published' } },
      ],
      connections: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
      ],
      tags: ['social-media', 'automation', 'scheduling']
    },
    {
      id: 'template-2',
      name: 'Data Processing Pipeline',
      description: 'Clean, transform, and analyze incoming data',
      nodes: [
        { id: '1', type: 'input', position: { x: 100, y: 50 }, data: { label: 'Raw Data' } },
        { id: '2', type: 'default', position: { x: 300, y: 50 }, data: { label: 'Clean Data' } },
        { id: '3', type: 'default', position: { x: 500, y: 50 }, data: { label: 'Transform' } },
        { id: '4', type: 'output', position: { x: 700, y: 50 }, data: { label: 'Export Results' } },
      ],
      connections: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e3-4', source: '3', target: '4' },
      ],
      tags: ['data', 'processing', 'analytics']
    },
  ],
  
  // Actions
  setCurrentView: (view) => set({ currentView: view }),
  
  setUser: (user) => set({ user }),
  
  addWorkflow: (workflow) => set((state) => ({
    workflows: [...state.workflows, workflow]
  })),
  
  setCurrentWorkflow: (workflow) => set({ currentWorkflow: workflow }),
  
  setNodes: (nodes) => set({ nodes }),
  
  setEdges: (edges) => set({ edges }),
  
  setSelectedNode: (nodeId) => set({ selectedNode: nodeId }),
  
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  setCurrentTab: (tab) => set({ currentTab: tab }),
  
  updateNodeData: (nodeId, data) => set((state) => ({
    nodes: state.nodes.map(node => 
      node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
    )
  })),
  
  addNode: (node) => set((state) => ({
    nodes: [...state.nodes, node]
  })),
  
  deleteNode: (nodeId) => set((state) => ({
    nodes: state.nodes.filter(node => node.id !== nodeId),
    edges: state.edges.filter(edge => edge.source !== nodeId && edge.target !== nodeId)
  })),
  
  loadTemplate: (template) => {
    set({
      nodes: template.nodes.map(node => ({ ...node, id: `${node.id}-${Date.now()}` })),
      edges: template.connections.map(conn => ({ 
        ...conn, 
        id: `${conn.id}-${Date.now()}`,
        source: `${conn.source}-${Date.now()}`,
        target: `${conn.target}-${Date.now()}`
      }))
    });
  },
}));