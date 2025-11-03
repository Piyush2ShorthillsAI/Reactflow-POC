'use client';

import React, { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  Node,
  Edge,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  NodeMouseHandler,
  ConnectionLineType,
} from '@xyflow/react';
import { nodeTypes } from '@/components/nodes';
import { useLayout } from '@/hooks/useLayout';
import { useFlowStore } from '@/hooks/useFlowStore';
import Sidebar from './Sidebar';

import '@xyflow/react/dist/style.css';

const defaultInitialNodes: Node[] = [
  {
    id: 'campaign-start-1',
    type: 'campaignStartNode',
    position: { x: 400, y: 50 },
    data: { label: 'Campaign Start' },
    draggable: false,
  },
  {
    id: 'add-action-1',
    type: 'addActionNode',
    position: { x: 400, y: 110 },
    data: { label: '+ Add Action' },
    draggable: false,
  },
];

const defaultInitialEdges: Edge[] = [
  // No edge between Campaign Start and Add Action button
];

// Load saved flow from localStorage
const getInitialNodes = (): Node[] => {
  if (typeof window === 'undefined') return defaultInitialNodes;
  
  try {
    const saved = localStorage.getItem('campaign-flow-nodes');
    return saved ? JSON.parse(saved) : defaultInitialNodes;
  } catch (error) {
    console.error('Error loading nodes from localStorage:', error);
    return defaultInitialNodes;
  }
};

const getInitialEdges = (): Edge[] => {
  if (typeof window === 'undefined') return defaultInitialEdges;
  
  try {
    const saved = localStorage.getItem('campaign-flow-edges');
    return saved ? JSON.parse(saved) : defaultInitialEdges;
  } catch (error) {
    console.error('Error loading edges from localStorage:', error);
    return defaultInitialEdges;
  }
};

const FlowCanvas = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(getInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(getInitialEdges());
  const { openSidebar } = useFlowStore();

  // Save to localStorage whenever nodes or edges change
  useEffect(() => {
    try {
      localStorage.setItem('campaign-flow-nodes', JSON.stringify(nodes));
    } catch (error) {
      console.error('Error saving nodes to localStorage:', error);
    }
  }, [nodes]);

  useEffect(() => {
    try {
      localStorage.setItem('campaign-flow-edges', JSON.stringify(edges));
    } catch (error) {
      console.error('Error saving edges to localStorage:', error);
    }
  }, [edges]);

  // Apply layout when nodes change (disabled for manual branching layout)
  // useLayout();

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, type: 'smoothstep' }, eds));
    },
    [setEdges]
  );

  const onNodeClick: NodeMouseHandler = useCallback(
    (_, node) => {
      // Only open sidebar for send-message action nodes
      if (node.type === 'actionNode' && (node.data as any).actionType === 'send-message') {
        openSidebar(node.id, node.type || 'unknown');
      }
    },
    [openSidebar]
  );

  return (
    <div className="w-full h-screen">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.1}
        maxZoom={2}
        nodesDraggable={true}
      >
        {/* White dotted background */}
        <Background 
          color="#e5e7eb" 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1}
          style={{ backgroundColor: '#fafafa' }}
        />
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            switch (node.type) {
              case 'campaignStartNode':
                return 'transparent';
              case 'addActionNode':
                return '#3b82f6';
              case 'actionNode':
                return '#f3f4f6';
              case 'delayNode':
                return '#ffffff';
              case 'noReplyNode':
                return '#ffffff';
              case 'repliedNode':
                return '#ffffff';
              case 'endNode':
                return '#dbeafe';
              case 'sendConnectionRequestNode':
                return '#f3f4f6';
              case 'ifConnectionNode':
                return '#f3f4f6';
              case 'ifOpenProfileNode':
                return '#f3f4f6';
              case 'inMailNode':
                return '#f3f4f6';
              case 'viewProfileNode':
                return '#f3f4f6';
              case 'followNode':
                return '#f3f4f6';
              case 'likePostNode':
                return '#f3f4f6';
              default:
                return '#e5e7eb';
            }
          }}
          maskColor="rgba(0, 0, 0, 0.05)"
        />
      </ReactFlow>
      <Sidebar />
    </div>
  );
};

export default FlowCanvas;

