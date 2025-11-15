'use client';

import { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Edge,
  type Node,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import PieceNode, { type PieceNodeData } from './components/PieceNode';
import { generateAllPieces } from '@/app/pieces/lib/piece-generator';
import type { PieceAppearance } from '@/app/pieces/lib/types';

const nodeTypes = {
  pieceNode: PieceNode,
};

export default function PiecesSimulationPage() {
  const allPieces = generateAllPieces();

  const [appearance, setAppearance] = useState<PieceAppearance>({
    version: 'v2',
    stripedCut: true,
    colorful: true,
  });

  // Initialize with a few sample nodes
  const initialNodes: Node[] = [
    {
      id: '1',
      type: 'pieceNode',
      position: { x: 100, y: 100 },
      data: {
        piece: allPieces[0],
        appearance,
      },
    },
    {
      id: '2',
      type: 'pieceNode',
      position: { x: 300, y: 100 },
      data: {
        piece: allPieces[10],
        appearance,
      },
    },
    {
      id: '3',
      type: 'pieceNode',
      position: { x: 500, y: 100 },
      data: {
        piece: allPieces[20],
        appearance,
      },
    },
    {
      id: '4',
      type: 'pieceNode',
      position: { x: 300, y: 300 },
      data: {
        piece: allPieces[30],
        appearance,
      },
    },
  ];

  const initialEdges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2', animated: true },
    { id: 'e2-3', source: '2', target: '3', animated: true },
    { id: 'e2-4', source: '2', target: '4', animated: true },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-screen w-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b p-4 shadow-sm z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">OXDRAH Pieces Simulation</h1>

          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={appearance.stripedCut}
                onChange={(e) => {
                  const newAppearance = { ...appearance, stripedCut: e.target.checked };
                  setAppearance(newAppearance);
                  setNodes((nds) =>
                    nds.map((node) => ({
                      ...node,
                      data: { ...node.data, appearance: newAppearance },
                    }))
                  );
                }}
                className="rounded"
              />
              <span>刻痕</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={appearance.colorful}
                onChange={(e) => {
                  const newAppearance = { ...appearance, colorful: e.target.checked };
                  setAppearance(newAppearance);
                  setNodes((nds) =>
                    nds.map((node) => ({
                      ...node,
                      data: { ...node.data, appearance: newAppearance },
                    }))
                  );
                }}
                className="rounded"
              />
              <span>彩色</span>
            </label>

            <select
              value={appearance.version}
              onChange={(e) => {
                const newAppearance = { ...appearance, version: e.target.value as 'v1' | 'v2' };
                setAppearance(newAppearance);
                setNodes((nds) =>
                  nds.map((node) => ({
                    ...node,
                    data: { ...node.data, appearance: newAppearance },
                  }))
                );
              }}
              className="px-3 py-1 border rounded"
            >
              <option value="v1">版本 1</option>
              <option value="v2">版本 2</option>
            </select>
          </div>
        </div>
      </div>

      {/* React Flow Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
          <Controls />
          <MiniMap
            nodeColor={(node) => {
              const data = node.data as PieceNodeData;
              if (!data.piece) return '#ccc';
              return appearance.colorful ? data.piece.color : data.piece.bicolor === 'dark' ? '#000' : '#fff';
            }}
            nodeStrokeWidth={3}
            className="bg-white"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
