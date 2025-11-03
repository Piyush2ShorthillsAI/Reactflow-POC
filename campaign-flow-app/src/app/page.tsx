'use client';

import dynamic from 'next/dynamic';
import { ReactFlowProvider } from '@xyflow/react';

// Dynamic import to avoid SSR issues with React Flow
const FlowCanvas = dynamic(
  () => import('@/components/Flow/FlowCanvas'),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="w-full h-screen">
      <ReactFlowProvider>
        <FlowCanvas />
      </ReactFlowProvider>
    </main>
  );
}

