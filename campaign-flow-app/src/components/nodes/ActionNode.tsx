'use client';

import React, { memo, useCallback } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { ActionData } from '@/types/flow.types';

const ActionNode = ({ id, data }: NodeProps<ActionData>) => {
  const { setNodes, setEdges, getEdges } = useReactFlow();

  const handleDelete = useCallback(() => {
    // Get all edges to find children
    const allEdges = getEdges();
    
    // Generate new Add Action node ID once
    const newAddActionId = `add-action-${Date.now()}`;
    
    // Find the parent edge before modifying nodes
    const parentEdge = allEdges.find((edge) => edge.target === id);
    
    // Find the current node to get its position
    setNodes((nodes) => {
      const currentNode = nodes.find(n => n.id === id);
      if (!currentNode) return nodes;
      
      // Recursively find all descendant nodes
      const findAllDescendants = (nodeId: string, visited = new Set<string>()): Set<string> => {
        if (visited.has(nodeId)) return visited;
        visited.add(nodeId);
        
        // Find all children of this node
        const childEdges = allEdges.filter(edge => edge.source === nodeId);
        childEdges.forEach(edge => {
          findAllDescendants(edge.target, visited);
        });
        
        return visited;
      };
      
      // Get all nodes to delete (this node + all descendants)
      const nodesToDelete = findAllDescendants(id);
      
      // Remove the deleted nodes
      const remainingNodes = nodes.filter((node) => !nodesToDelete.has(node.id));
      
      // Create new Add Action button at the position of the deleted node (centered)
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
    
    // Update edges: remove edges connected to deleted nodes and create new edge from parent to Add Action button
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
      
      // Remove all edges connected to deleted nodes
      const filteredEdges = edges.filter((edge) =>
        !nodesToDelete.has(edge.source) && !nodesToDelete.has(edge.target)
      );
      
      // If there was a parent, create edge from parent to new Add Action button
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
        <span className="text-gray-700 text-sm">📧</span>
        <span className="text-gray-800 text-sm font-medium flex-1">{data.label}</span>
        {data.message && (
          <span className="text-xs text-green-600" title="Message configured">✓</span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent sidebar from opening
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

export default memo(ActionNode);

