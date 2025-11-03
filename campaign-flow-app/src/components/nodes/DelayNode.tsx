'use client';

import React, { memo, useState, useCallback } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { DelayNodeData } from '@/types/flow.types';

const DelayNode = ({ id, data }: NodeProps<DelayNodeData>) => {
  const { setNodes } = useReactFlow();
  const [showPopup, setShowPopup] = useState(false);
  const [inputValue, setInputValue] = useState(data.delayValue?.toString() || '');

  const handleClick = useCallback(() => {
    setShowPopup(true);
    setInputValue(data.delayValue?.toString() || '');
  }, [data.delayValue]);

  const handleSubmit = useCallback(() => {
    const newValue = parseInt(inputValue);
    if (!isNaN(newValue) && newValue >= 0) {
      setNodes((nodes) =>
        nodes.map((node) => {
          if (node.id === id) {
            return {
              ...node,
              data: {
                ...node.data,
                delayValue: newValue,
              },
            };
          }
          return node;
        })
      );
      setShowPopup(false);
    } else {
      alert('Please enter a valid number of days (0 or greater)');
    }
  }, [id, inputValue, setNodes]);

  const handleCancel = useCallback(() => {
    setShowPopup(false);
  }, []);

  return (
    <>
      <div className="simple-node clickable nodrag" onClick={handleClick}>
        <Handle type="target" position={Position.Top} id="target-top" />
        <div className="flex items-center gap-2">
          <span className="text-gray-700 text-sm">⏱️</span>
          <div className="flex-1 hover:text-blue-600 transition-colors">
            <span className="text-gray-800 text-sm font-medium">
              {data.delayValue !== undefined
                ? `${data.delayValue} ${data.delayValue === 1 ? 'Day' : 'Days'}` 
                : 'Set Delay'}
            </span>
          </div>
        </div>
        <Handle type="source" position={Position.Bottom} id="source-bottom" />
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] nodrag"
          onClick={handleCancel}
        >
          <div 
            className="bg-white rounded-lg shadow-xl p-6 min-w-[320px] nodrag" 
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Set Delay</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Days
              </label>
              <input
                type="number"
                min="0"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="nodrag w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter days (0 or more)"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSubmit();
                  }
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    handleCancel();
                  }
                }}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCancel();
                }}
                className="nodrag px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSubmit();
                }}
                className="nodrag px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Set Delay
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default memo(DelayNode);

