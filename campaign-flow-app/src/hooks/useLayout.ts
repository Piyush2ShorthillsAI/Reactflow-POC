import { useEffect, useRef } from 'react';
import { useReactFlow, useStore, Node, Edge, ReactFlowState } from '@xyflow/react';
import dagre from '@dagrejs/dagre';

const nodeWidth = 220;
const nodeHeight = 80;

// Vertical layout using dagre
const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  
  // Set graph to vertical layout (TB = Top to Bottom)
  dagreGraph.setGraph({ 
    rankdir: 'TB',
    nodesep: 50,
    ranksep: 100,
    marginx: 50,
    marginy: 50,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    
    return {
      ...node,
      targetPosition: 'top' as const,
      sourcePosition: 'bottom' as const,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};

const nodeCountSelector = (state: ReactFlowState) => state.nodeLookup.size;

export const useLayout = () => {
  const initial = useRef(true);
  const nodeCount = useStore(nodeCountSelector);
  const { getNodes, getEdges, setNodes, setEdges, fitView } = useReactFlow();

  useEffect(() => {
    const nodes = getNodes();
    const edges = getEdges();

    if (nodes.length === 0) return;

    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
      nodes,
      edges
    );

    setNodes(layoutedNodes);
    setEdges(layoutedEdges);

    // Fit view on initial load and after changes
    if (initial.current) {
      setTimeout(() => {
        fitView({ padding: 0.2, duration: 300 });
      }, 0);
      initial.current = false;
    } else {
      setTimeout(() => {
        fitView({ padding: 0.2, duration: 300 });
      }, 100);
    }
  }, [nodeCount]);
};

export default useLayout;

