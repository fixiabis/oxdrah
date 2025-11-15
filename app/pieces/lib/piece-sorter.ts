import type { Piece, SortConfig } from './types';
import { SYMBOLS, COLORS, SERIES_ARRAY } from './constants';

function getSortValue(piece: Piece, sortField: string): number | string {
  switch (sortField) {
    case 'symbol':
      return SYMBOLS.indexOf(piece.symbol);
    case 'point':
      return piece.point;
    case 'direction': {
      const sortedDir = [...piece.direction].sort().join(',');
      return piece.direction.length * 1000 + sortedDir.localeCompare('');
    }
    case 'serial':
      return piece.serial;
    case 'bicolor':
      return piece.bicolor === 'light' ? 0 : 1;
    case 'color':
      return COLORS.indexOf(piece.color);
    case 'series':
      return SERIES_ARRAY.indexOf(piece.series);
    default:
      return 0;
  }
}

export function sortPieces(pieces: Piece[], sortConfigs: SortConfig[]): Piece[] {
  const filteredConfigs = sortConfigs.filter(c => c.field);
  if (filteredConfigs.length === 0) return pieces;

  return [...pieces].sort((a, b) => {
    for (const config of filteredConfigs) {
      const aVal = getSortValue(a, config.field);
      const bVal = getSortValue(b, config.field);

      let comparison = 0;
      if (aVal < bVal) comparison = -1;
      else if (aVal > bVal) comparison = 1;

      if (comparison !== 0) {
        return config.order === 'desc' ? -comparison : comparison;
      }
    }
    return 0;
  });
}
