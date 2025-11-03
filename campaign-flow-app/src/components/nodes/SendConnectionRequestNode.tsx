'use client';

import React, { memo, useCallback } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { ActionData } from '@/types/flow.types';

const SendConnectionRequestNode = ({ id, data }: NodeProps<ActionData>) => {
  const { setNodes, setEdges, getEdges } = useReactFlow();

  const handleDelete = useCallback(() => {
    const allEdges = getEdges();
    const newAddActionId = `add-action-${Date.now()}`;
    const parentEdge = allEdges.find((edge) => edge.target === id);
    
    setNodes((nodes) => {
      const currentNode = nodes.find(n => n.id === id);
      if (!currentNode) return nodes;
      
      const findAllDescendants = (nodeId: string, visited = new Set<string>()): Set<string> => {
        if (visited.has(nodeId)) return visited;
        visited.add(nodeId);
        
        const childEdges = allEdges.filter(edge => edge.source === nodeId);
        childEdges.forEach(edge => {
          findAllDescendants(edge.target, visited);
        });
        
        return visited;
      };
      
      const nodesToDelete = findAllDescendants(id);
      const remainingNodes = nodes.filter((node) => !nodesToDelete.has(node.id));
      
        const newAddActionNode = {
          id: newAddActionId,
          type: 'addActionNode',
          position: { 
            x: 400,
            y: 110 
          },
          data: { label: '+ Add Action' },
          draggable: false,
        };
      
      remainingNodes.push(newAddActionNode);
      return remainingNodes;
    });
    
    setEdges((edges) => {
      const nodesToDelete = new Set<string>();
      const findAllDescendants = (nodeId: string, visited = new Set<string>()): Set<string> => {
        if (visited.has(nodeId)) return visited;
        visited.add(nodeId);
        
        const childEdges = allEdges.filter(edge => edge.source === nodeId);
        childEdges.forEach(edge => {
          findAllDescendants(edge.target, visited);
        });
        
        return visited;
      };
      
      findAllDescendants(id, nodesToDelete);
      
      const filteredEdges = edges.filter((edge) =>
        !nodesToDelete.has(edge.source) && !nodesToDelete.has(edge.target)
      );
      
      if (parentEdge) {
        filteredEdges.push({
          id: `${parentEdge.source}-${newAddActionId}`,
          source: parentEdge.source,
          target: newAddActionId,
          type: 'smoothstep',
        });
      }
      
      return filteredEdges;
    });
  }, [id, setNodes, setEdges, getEdges]);

  return (
    <div className="simple-node">
      <Handle type="target" position={Position.Top} id="target-top" />
      <div className="flex items-center gap-2">
        <span className="text-gray-700 text-sm">👤</span>
        <span className="text-gray-800 text-sm font-medium flex-1">{data.label}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          className="nodrag text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Delete node"
        >
          ✕
        </button>
      </div>
      <Handle type="source" position={Position.Bottom} id="source-bottom" />
    </div>
  );
};

export default memo(SendConnectionRequestNode);

