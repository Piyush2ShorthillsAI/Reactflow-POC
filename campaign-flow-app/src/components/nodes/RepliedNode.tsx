'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { RepliedNodeData } from '@/types/flow.types';

const RepliedNode = ({ data }: NodeProps<RepliedNodeData>) => {
  return (
    <div className="simple-node">
      <Handle type="target" position={Position.Top} id="target-top" />
      <div className="flex items-center gap-2">
        <span className="text-gray-700 text-sm">💬</span>
        <span className="text-gray-800 text-sm font-medium">{data.label}</span>
      </div>
      <Handle type="source" position={Position.Bottom} id="source-bottom" />
    </div>
  );
};

export default memo(RepliedNode);

