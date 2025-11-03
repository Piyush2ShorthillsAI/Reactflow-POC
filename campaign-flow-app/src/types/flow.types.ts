import { Node, Edge } from '@xyflow/react';

export type ActionType = 
  | 'send-connection-request'
  | 'if-connection'
  | 'if-open-profile'
  | 'send-message'
  | 'inmail'
  | 'view-profile'
  | 'follow'
  | 'like-post';

export interface CampaignStartData {
  label: string;
}

export interface AddActionData {
  label: string;
}

export interface ActionData {
  label: string;
  actionType: ActionType;
  message?: string;
}

export interface DelayNodeData {
  label: string;
  delayValue?: number;
}

export interface NoReplyNodeData {
  label: string;
}

export interface RepliedNodeData {
  label: string;
  info?: string;
}

export interface EndNodeData {
  label: string;
}

export type CustomNodeData = 
  | CampaignStartData 
  | AddActionData 
  | ActionData 
  | DelayNodeData 
  | NoReplyNodeData
  | RepliedNodeData 
  | EndNodeData;

export type CustomNode = Node<CustomNodeData>;
export type CustomEdge = Edge;

export interface SidebarState {
  isOpen: boolean;
  nodeId: string | null;
  nodeType: string | null;
}

