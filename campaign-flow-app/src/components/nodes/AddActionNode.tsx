'use client';

import React, { memo, useState } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { AddActionData, ActionType } from '@/types/flow.types';

// Action options with icons
const actionOptions: { type: ActionType; label: string; icon: string }[] = [
  { type: 'send-connection-request', label: 'Send Connection Request', icon: '👤' },
  { type: 'if-connection', label: 'If Connection', icon: '👥' },
  { type: 'if-open-profile', label: 'If Open Profile', icon: '✉️' },
  { type: 'send-message', label: 'Send Message', icon: '💬' },
  { type: 'inmail', label: 'InMail', icon: '💼' },
  { type: 'view-profile', label: 'View Profile', icon: '👁️' },
  { type: 'follow', label: 'Follow', icon: '➕' },
  { type: 'like-post', label: 'Like Post', icon: '👍' },
];

const AddActionNode = ({ id, data }: NodeProps<AddActionData>) => {
  const [showOptions, setShowOptions] = useState(false);
  const { setNodes, setEdges, getNode, getNodes, getEdges } = useReactFlow();

  // Get available actions by filtering out already used ones
  const getAvailableActions = () => {
    const allNodes = getNodes();
    
    // Collect all action types currently in use
    const usedActionTypes = new Set<ActionType>();
    allNodes.forEach((node) => {
      if (node.data && (node.data as any).actionType) {
        usedActionTypes.add((node.data as any).actionType as ActionType);
      }
    });
    
    // Filter out used actions from the options
    return actionOptions.filter((option) => !usedActionTypes.has(option.type));
  };

  const handleActionClick = (actionType: ActionType, actionLabel: string) => {
    const currentNode = getNode(id);
    if (!currentNode) return;

    const allNodes = getNodes();
    const allEdges = getEdges();

    // Find the parent node (the node that connects to this Add Action button)
    const parentEdge = allEdges.find((edge) => edge.target === id);
    const parentNodeId = parentEdge?.source;

    // Calculate positions
    const baseX = currentNode.position.x;
    const baseY = currentNode.position.y;

    // Map action type to node type
    const nodeTypeMap: Record<ActionType, string> = {
      'send-connection-request': 'sendConnectionRequestNode',
      'if-connection': 'ifConnectionNode',
      'if-open-profile': 'ifOpenProfileNode',
      'send-message': 'actionNode',
      'inmail': 'inMailNode',
      'view-profile': 'viewProfileNode',
      'follow': 'followNode',
      'like-post': 'likePostNode',
    };

    let newNodes: any[] = [];
    let newEdges: any[] = [];

    // Special handling for "Send Message" with branching
    if (actionType === 'send-message') {
      const actionNodeId = `action-${Date.now()}`;
      const delayNodeId = `delay-${Date.now()}`;
      const repliedNodeId = `replied-${Date.now()}`;
      const endNodeId = `end-${Date.now()}`;
      const addActionDelayId = `add-action-delay-${Date.now()}`;

      newNodes = [
        {
          id: actionNodeId,
          type: 'actionNode',
          position: { x: baseX + 50, y: baseY + 50 },
          data: { label: actionLabel, actionType },
        },
        {
          id: delayNodeId,
          type: 'delayNode',
          position: { x: baseX - 80, y: baseY + 180 },
          data: { label: 'Delay' },
        },
        {
          id: addActionDelayId,
          type: 'addActionNode',
          position: { x: baseX - 180, y: baseY + 290 },
          data: { label: '+ Add Action' },
        },
        {
          id: repliedNodeId,
          type: 'repliedNode',
          position: { x: baseX + 180, y: baseY + 180 },
          data: { label: 'Replied' },
        },
        {
          id: endNodeId,
          type: 'endNode',
          position: { x: baseX + 180, y: baseY + 280 },
          data: { label: 'End' },
        },
      ];

      newEdges = [
        {
          id: `${parentNodeId || id}-${actionNodeId}`,
          source: parentNodeId || id,
          target: actionNodeId,
          type: 'smoothstep',
        },
        {
          id: `${actionNodeId}-${delayNodeId}`,
          source: actionNodeId,
          target: delayNodeId,
          type: 'smoothstep',
        },
        {
          id: `${delayNodeId}-${addActionDelayId}`,
          source: delayNodeId,
          target: addActionDelayId,
          type: 'smoothstep',
        },
        {
          id: `${actionNodeId}-${repliedNodeId}`,
          source: actionNodeId,
          target: repliedNodeId,
          type: 'smoothstep',
        },
        {
          id: `${repliedNodeId}-${endNodeId}`,
          source: repliedNodeId,
          target: endNodeId,
          type: 'smoothstep',
        },
      ];
    } else {
      // Simple linear flow for other actions
      const actionNodeId = `${actionType}-${Date.now()}`;
      const addActionId = `add-action-${Date.now()}`;

      newNodes = [
        {
          id: actionNodeId,
          type: nodeTypeMap[actionType],
          position: { x: baseX + 50, y: baseY + 50 },
          data: { label: actionLabel, actionType },
        },
        {
          id: addActionId,
          type: 'addActionNode',
          position: { x: baseX, y: baseY + 170 },
          data: { label: '+ Add Action' },
        },
      ];

      newEdges = [
        {
          id: `${parentNodeId || id}-${actionNodeId}`,
          source: parentNodeId || id,
          target: actionNodeId,
          type: 'smoothstep',
        },
        {
          id: `${actionNodeId}-${addActionId}`,
          source: actionNodeId,
          target: addActionId,
          type: 'smoothstep',
        },
      ];
    }

    // Remove the current Add Action button after adding nodes
    const filteredNodes = allNodes.filter((node) => node.id !== id);
    
    // Remove edges connected to the removed Add Action button
    const filteredEdges = allEdges.filter((edge) => 
      edge.source !== id && edge.target !== id
    );
    
    // Update nodes and edges
    setNodes([...filteredNodes, ...newNodes]);
    setEdges([...filteredEdges, ...newEdges]);
    setShowOptions(false);
  };

  return (
    <div className="relative flex items-center gap-3 bg-transparent">
      <Handle type="target" position={Position.Top} id="target-top" className="opacity-0" />
      
      {/* Add Action Button */}
      <button
        className="nodrag px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all flex items-center gap-2"
        onClick={() => setShowOptions(!showOptions)}
      >
        <span className="text-lg">➕</span>
        <span>Add action</span>
      </button>
      
      {/* Dropdown Menu */}
      {showOptions && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 min-w-[280px]">
          <div className="p-2 max-h-96 overflow-y-auto">
            {getAvailableActions().length > 0 ? (
              getAvailableActions().map((option) => (
                <button
                  key={option.type}
                  className="nodrag w-full text-left px-4 py-3 text-sm hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-3"
                  onClick={() => handleActionClick(option.type, option.label)}
                >
                  <span className="text-xl">{option.icon}</span>
                  <span className="font-medium text-gray-800">{option.label}</span>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                No more actions available
              </div>
            )}
          </div>
        </div>
      )}
      
      <Handle type="source" position={Position.Bottom} id="source-bottom" className="opacity-0" />
    </div>
  );
};

export default memo(AddActionNode);

