import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { PieceCard } from '@/app/pieces/components/PieceCard';
import type { Piece, PieceAppearance } from '@/app/pieces/lib/types';

export type PieceNodeData = {
  piece: Piece;
  appearance: PieceAppearance;
  [key: string]: unknown;
};

function PieceNode({ data, selected }: NodeProps) {
  const pieceData = data as PieceNodeData;
  return (
    <div className={`relative ${selected ? 'ring-2 ring-blue-500 rounded-[0.5cm]' : ''}`}>
      {/* Connection handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-blue-500"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-green-500"
      />
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-blue-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-green-500"
      />

      {/* Piece card */}
      <PieceCard piece={pieceData.piece} appearance={pieceData.appearance} />
    </div>
  );
}

export default memo(PieceNode);
