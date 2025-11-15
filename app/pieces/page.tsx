'use client';

import { useState, useMemo } from 'react';
import type { PieceAppearance, SortConfig, FilterConfig } from './lib/types';
import { generateAllPieces } from './lib/piece-generator';
import { sortPieces } from './lib/piece-sorter';
import { filterPieces } from './lib/piece-filter';
import { PieceCard } from './components/PieceCard';
import { AppearanceControls, SortControls, FilterControls } from './components/Controls';

export default function PiecesPage() {
  const [appearance, setAppearance] = useState<PieceAppearance>({
    version: 'v2',
    stripedCut: true,
    colorful: true,
  });

  const [sortConfigs, setSortConfigs] = useState<SortConfig[]>([]);
  const [filterConfigs, setFilterConfigs] = useState<FilterConfig[]>([]);

  const allPieces = useMemo(() => generateAllPieces(), []);

  const processedPieces = useMemo(() => {
    let pieces = allPieces;
    pieces = filterPieces(pieces, filterConfigs);
    pieces = sortPieces(pieces, sortConfigs);
    return pieces;
  }, [allPieces, filterConfigs, sortConfigs]);

  // Chunk pieces into pages (24 per page for 6x4 grid)
  const piecesPerPage = 24;
  const pageCount = Math.ceil(processedPieces.length / piecesPerPage);
  const pages = useMemo(() => {
    const result = [];
    for (let i = 0; i < pageCount; i++) {
      result.push(processedPieces.slice(i * piecesPerPage, (i + 1) * piecesPerPage));
    }
    return result;
  }, [processedPieces, pageCount]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-4 space-y-4">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center py-4">OXDRAH PIECES</h1>

        {/* Controls */}
        <div className="space-y-4">
          <AppearanceControls appearance={appearance} onChange={setAppearance} />
          <SortControls sortConfigs={sortConfigs} onChange={setSortConfigs} />
          <FilterControls filterConfigs={filterConfigs} onChange={setFilterConfigs} />
        </div>

        {/* Stats */}
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <p className="text-sm text-gray-600">
            顯示 <span className="font-semibold">{processedPieces.length}</span> 個棋子
            {processedPieces.length !== allPieces.length && (
              <span> (共 {allPieces.length} 個)</span>
            )}
          </p>
        </div>

        {/* Pieces Grid */}
        <div className="space-y-8">
          {pages.map((pagePieces, pageIndex) => (
            <div key={pageIndex} className="bg-white rounded-lg shadow-md print:shadow-none overflow-hidden">
              <div className="flex flex-wrap p-[0.5cm] gap-[0.5cm]">
                {pagePieces.map((piece, index) => (
                  <PieceCard key={`${piece.serial}-${piece.symbol}-${index}`} piece={piece} appearance={appearance} />
                ))}
              </div>
              {pageIndex < pages.length - 1 && (
                <div className="py-3 px-4 border-t text-center text-sm text-gray-500 print:hidden">
                  頁面 {pageIndex + 1} / {pages.length}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
