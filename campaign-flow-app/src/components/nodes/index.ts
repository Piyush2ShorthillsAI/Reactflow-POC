import CampaignStartNode from './CampaignStartNode';
import AddActionNode from './AddActionNode';
import ActionNode from './ActionNode';
import DelayNode from './DelayNode';
import NoReplyNode from './NoReplyNode';
import RepliedNode from './RepliedNode';
import EndNode from './EndNode';
import SendConnectionRequestNode from './SendConnectionRequestNode';
import IfConnectionNode from './IfConnectionNode';
import IfOpenProfileNode from './IfOpenProfileNode';
import InMailNode from './InMailNode';
import ViewProfileNode from './ViewProfileNode';
import FollowNode from './FollowNode';
import LikePostNode from './LikePostNode';

export const nodeTypes = {
  campaignStartNode: CampaignStartNode,
  addActionNode: AddActionNode,
  actionNode: ActionNode,
  delayNode: DelayNode,
  noReplyNode: NoReplyNode,
  repliedNode: RepliedNode,
  endNode: EndNode,
  sendConnectionRequestNode: SendConnectionRequestNode,
  ifConnectionNode: IfConnectionNode,
  ifOpenProfileNode: IfOpenProfileNode,
  inMailNode: InMailNode,
  viewProfileNode: ViewProfileNode,
  followNode: FollowNode,
  likePostNode: LikePostNode,
};

export {
  CampaignStartNode,
  AddActionNode,
  ActionNode,
  DelayNode,
  NoReplyNode,
  RepliedNode,
  EndNode,
  SendConnectionRequestNode,
  IfConnectionNode,
  IfOpenProfileNode,
  InMailNode,
  ViewProfileNode,
  FollowNode,
  LikePostNode,
};

