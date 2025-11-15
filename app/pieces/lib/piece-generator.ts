import type { Piece, PieceBicolor } from './types';
import { SYMBOLS, POINTS, DIRECTION_ARRAYS, COLORS, SERIES_ARRAY } from './constants';

export function generateAllPieces(): Piece[] {
  const pieces: Piece[] = [];

  SYMBOLS.slice(0, 6).forEach((_, symbolIndex) => {
    POINTS.forEach((point, pointIndex) => {
      DIRECTION_ARRAYS.forEach((directions, directionIndex) => {
        const actualSymbolIndex = symbolIndex + ((pointIndex + directionIndex) % 3) * 6;
        const symbol = SYMBOLS[actualSymbolIndex];
        const color = COLORS[symbolIndex % 6];
        const serial = point + directionIndex * POINTS.length;
        const direction = directions[pointIndex];
        const series = SERIES_ARRAY[Math.floor(actualSymbolIndex / 6)];

        // Bicolor calculation logic
        const isEvenSymbol = symbolIndex < 6 ? symbolIndex % 2 === 0 : symbolIndex % 2 === 1;
        const isEvenDirection = directionIndex % 2 === 0;
        const isEvenPoint = point % 2 === 0;

        let bicolor: PieceBicolor;
        if (isEvenSymbol) {
          bicolor = isEvenDirection
            ? (isEvenPoint ? 'dark' : 'light')
            : (isEvenPoint ? 'light' : 'dark');
        } else {
          bicolor = isEvenDirection
            ? (isEvenPoint ? 'light' : 'dark')
            : (isEvenPoint ? 'dark' : 'light');
        }

        pieces.push({
          symbol,
          color,
          point,
          serial,
          direction,
          series,
          bicolor,
        });
      });
    });
  });

  return pieces;
}
