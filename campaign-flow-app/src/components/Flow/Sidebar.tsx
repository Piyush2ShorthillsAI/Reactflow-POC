'use client';

import React, { useState, useCallback } from 'react';
import { useFlowStore } from '@/hooks/useFlowStore';
import { useReactFlow } from '@xyflow/react';

const Sidebar = () => {
  const { isOpen, nodeId, nodeType, closeSidebar } = useFlowStore();
  const { getNode, setNodes } = useReactFlow();
  const [message, setMessage] = useState('');

  // Get node reference (will be null if nodeId is null)
  const node = nodeId ? getNode(nodeId) : null;
  
  const handleSaveMessage = useCallback(() => {
    if (!nodeId) return;
    
    setNodes((nodes) =>
      nodes.map((n) => {
        if (n.id === nodeId) {
          return {
            ...n,
            data: {
              ...n.data,
              message: message,
            },
          };
        }
        return n;
      })
    );
    
    closeSidebar();
  }, [nodeId, message, setNodes, closeSidebar]);

  React.useEffect(() => {
    if (node && node.data.message) {
      setMessage(node.data.message);
    } else {
      setMessage('');
    }
  }, [node]);

  // Early return AFTER all hooks
  if (!isOpen || !nodeId) return null;
  
  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300 ease-in-out">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Write Message</h2>
          <button
            onClick={closeSidebar}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close sidebar"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Message Content
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..."
                className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-800"
                autoFocus
              />
              <p className="mt-2 text-xs text-gray-500">
                {message.length} characters
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">💡 Tips</h3>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• Keep your message personalized and professional</li>
                <li>• Include a clear call-to-action</li>
                <li>• Mention specific details about their profile</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 space-y-3">
          <button
            onClick={handleSaveMessage}
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
          >
            Save Message
          </button>
          <button
            onClick={closeSidebar}
            className="w-full px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

