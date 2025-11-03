# Campaign Flow Builder

A powerful and intuitive campaign workflow builder built with Next.js, TypeScript, and React Flow.

## Features

- 📤 **Campaign Start Header**: Clean title header for your campaign
- ➕ **Add Action Button**: Blue button with dropdown menu showing 8 action options with icons
- 📝 **Import Button**: Side-by-side with Add Action for importing workflows
- 🎯 **Action Options with Icons**:
  - 👤 Send Connection Request
  - 👥 If Connection
  - ✉️ If Open Profile
  - 💬 Send Message
  - 💼 InMail
  - 👁️ View Profile
  - ➕ Follow
  - 👍 Like Post
- ⏱️ **Delay Node**: Actionable node with increment/decrement controls
- ℹ️ **Replied Node**: Informational node showing status
- 🏁 **End Node**: Campaign endpoint
- 📊 **Vertical Auto-Layout**: Automatic vertical arrangement using Dagre
- 🎨 **Beautiful UI**: Clean white background with subtle dots, modern buttons
- 📱 **Sidebar**: Right-side configuration panel
- 🗺️ **Mini Map**: Overview of entire flow

## Tech Stack

- **Next.js 14+**: React framework with App Router
- **TypeScript**: Type-safe development
- **React Flow**: Flow diagram library
- **Dagre**: Graph layout algorithm
- **Zustand**: State management
- **Tailwind CSS**: Styling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Navigate to the project directory:
   ```bash
   cd campaign-flow-app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a Workflow

1. **Start**: The workflow begins with the "Campaign Start" node (fixed)
2. **Add Actions**: Click the "+ Add Action" button
3. **Choose Action**: Select one of 8 available actions from the dropdown
4. **Auto-Layout**: Nodes are automatically arranged vertically
5. **Configure Delay**: Use +/- buttons on delay nodes to adjust timing
6. **View Info**: Click nodes to open the sidebar for more details

### Node Types

| Node Type | Description | Interactive | Icon |
|-----------|-------------|-------------|------|
| Campaign Start | Title header | No | 📤 |
| Add Action | Button with dropdown menu | Yes | ➕ |
| Action Nodes | 8 campaign actions with delete button | Yes (X) | 📧 |
| Delay Node | Shows days (e.g., "2 Days") | No | ⏱️ |
| No Reply Yet | Informational status | No | 📭 |
| Replied | Informational status | No | 💬 |
| End Node | Workflow endpoint | No | ✓ |

### Dynamic Flow Structure

When you click any action (e.g., "Send Message"), the following branching structure is created:
```
        Campaign Start
              ↓
       [Add Action] (disappears after use)
              ↓
    Send Message (with X button)
         ↙        ↘
   ⏱️ Set Delay  💬 Replied
        ↓            ↓
   [+Add Action]   ✓ End
        ↓
    (expandable)
```

### Branching Logic:
- **Initial Add Action**: Disappears after first use
- **Left Branch (Delay)**: 
  - Delay node → Add Action button
  - Expandable: Can add more actions
  - Build complex sequences on this side
- **Right Branch (Replied)**: 
  - Replied node (annotation only)
  - End node (terminal)
  - Clean, simple termination path

## Project Structure

```
campaign-flow-app/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── page.tsx        # Main page
│   │   ├── layout.tsx      # Root layout
│   │   └── globals.css     # Global styles
│   ├── components/
│   │   ├── Flow/
│   │   │   ├── FlowCanvas.tsx  # Main flow component
│   │   │   └── Sidebar.tsx     # Configuration sidebar
│   │   └── nodes/          # Custom node components
│   │       ├── CampaignStartNode.tsx
│   │       ├── AddActionNode.tsx
│   │       ├── ActionNode.tsx
│   │       ├── DelayNode.tsx
│   │       ├── RepliedNode.tsx
│   │       ├── EndNode.tsx
│   │       └── index.ts
│   ├── hooks/
│   │   ├── useLayout.ts    # Vertical layout logic
│   │   └── useFlowStore.ts # State management
│   ├── styles/
│   │   └── flow-theme.css  # Custom flow styles
│   └── types/
│       └── flow.types.ts   # TypeScript types
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Customization

### Styling

- **Background**: Modify `flow-theme.css` to change the dotted background
- **Node Colors**: Edit node-specific classes in `flow-theme.css`
- **Border Radius**: Adjust `--xy-node-border-radius-default` CSS variable

### Adding New Actions

Edit `src/components/nodes/AddActionNode.tsx`:

```typescript
const actionOptions: { type: ActionType; label: string }[] = [
  // Add your new action here
  { type: 'your-action', label: 'Your Action Label' },
];
```

Don't forget to update the types in `src/types/flow.types.ts`.

## Build for Production

```bash
npm run build
npm start
```

## License

MIT

## Support

For issues and questions, please create an issue in the repository.

