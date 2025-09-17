import React, { useCallback, useRef } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  ConnectionLineType,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useAppStore } from '../store/appStore';
import Sidebar from './Sidebar';
import Toolbar from './Toolbar';
import NodePropertiesPanel from './NodePropertiesPanel';
import CustomNode from './nodes/CustomNode';
import CodeNode from './nodes/CodeNode';

const nodeTypes = {
  custom: CustomNode,
  code: CodeNode,
};

const defaultEdgeOptions = {
  animated: true,
  type: 'smoothstep',
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: '#3b82f6',
  },
  style: {
    strokeWidth: 2,
  },
};

const WorkflowEditor = () => {
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    selectedNode,
    setSelectedNode,
    sidebarOpen,
  } = useAppStore();

  const [nodesState, setNodesState, onNodesChange] = useNodesState(nodes);
  const [edgesState, setEdgesState, onEdgesChange] = useEdgesState(edges);
  const reactFlowWrapper = useRef(null);

  // Sync with store
  React.useEffect(() => {
    setNodesState(nodes);
  }, [nodes, setNodesState]);

  React.useEffect(() => {
    setEdgesState(edges);
  }, [edges, setEdgesState]);

  const onConnect = useCallback((params) => {
    const newEdge = {
      ...params,
      id: `edge-${Date.now()}`,
      ...defaultEdgeOptions,
    };
    setEdgesState((eds) => addEdge(newEdge, eds));
    setEdges([...edgesState, newEdge]);
  }, [setEdgesState, setEdges, edgesState]);

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node.id);
  }, [setSelectedNode]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const onNodesChangeHandler = useCallback((changes) => {
    onNodesChange(changes);
    // Update store with latest nodes
    const updatedNodes = changes.reduce((acc, change) => {
      if (change.type === 'position' && change.dragging === false) {
        return acc.map(node => 
          node.id === change.id 
            ? { ...node, position: change.position }
            : node
        );
      }
      return acc;
    }, nodesState);
    setNodes(updatedNodes);
  }, [onNodesChange, nodesState, setNodes]);

  const onEdgesChangeHandler = useCallback((changes) => {
    onEdgesChange(changes);
    // Update store with latest edges
    setEdges(edgesState);
  }, [onEdgesChange, edgesState, setEdges]);

  return (
    <div className="h-screen gradient-bg flex">
      {/* Sidebar */}
      {sidebarOpen && <Sidebar />}
      
      {/* Main Editor */}
      <div className="flex-1 flex flex-col">
        <Toolbar />
        
        <div className="flex-1 relative">
          <div ref={reactFlowWrapper} className="w-full h-full">
            <ReactFlow
              nodes={nodesState}
              edges={edgesState}
              onNodesChange={onNodesChangeHandler}
              onEdgesChange={onEdgesChangeHandler}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              nodeTypes={nodeTypes}
              defaultEdgeOptions={defaultEdgeOptions}
              connectionLineType={ConnectionLineType.SmoothStep}
              fitView
              attributionPosition="bottom-left"
            >
              <Background 
                color="rgba(255, 255, 255, 0.1)" 
                gap={20}
                size={1}
              />
              <Controls 
                showZoom={true}
                showFitView={true}
                showInteractive={true}
              />
              <MiniMap 
                nodeColor="#3b82f6"
                maskColor="rgba(255, 255, 255, 0.1)"
              />
            </ReactFlow>
          </div>
        </div>
      </div>
      
      {/* Properties Panel */}
      {selectedNode && <NodePropertiesPanel />}
    </div>
  );
};

export default WorkflowEditor;