'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { CampaignStartData } from '@/types/flow.types';

const CampaignStartNode = ({ data }: NodeProps<CampaignStartData>) => {
  return (
    <div className="campaign-start-header">
      <div className="flex items-center justify-center gap-2 text-gray-800">
        <span className="text-2xl">📤</span>
        <span className="text-xl font-semibold">{data.label}</span>
      </div>
      <Handle type="source" position={Position.Bottom} id="source-bottom" className="opacity-0" />
    </div>
  );
};

export default memo(CampaignStartNode);

