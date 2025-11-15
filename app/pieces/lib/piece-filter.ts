import type { Piece, FilterConfig, DirectionType } from './types';

export function getDirectionType(direction: string[]): DirectionType {
  const len = direction.length;
  if (len === 0) return '無向';
  if (len === 1) return '一向';
  if (len === 2) {
    const opposites = [
      ['top', 'bottom'],
      ['bottom', 'top'],
      ['left', 'right'],
      ['right', 'left'],
    ];
    const sorted = [...direction].sort();
    const isOpposite = opposites.some(opp => sorted[0] === opp[0] && sorted[1] === opp[1]);
    return isOpposite ? '兩面' : '兩夾';
  }
  if (len === 3) return '三向';
  if (len === 4) return '四向';
  return '無向';
}

function getPieceValue(piece: Piece, field: string): string {
  switch (field) {
    case 'symbol':
      return piece.symbol;
    case 'point':
      return piece.point.toString();
    case 'direction':
      return getDirectionType(piece.direction);
    case 'serial':
      return piece.serial.toString();
    case 'bicolor':
      return piece.bicolor;
    case 'color':
      return piece.color;
    case 'series':
      return piece.series;
    default:
      return '';
  }
}

export function filterPieces(pieces: Piece[], filterConfigs: FilterConfig[]): Piece[] {
  if (filterConfigs.length === 0) return pieces;

  // Group filters by field
  const filtersByField: Record<string, { include: FilterConfig[]; exclude: FilterConfig[] }> = {};

  filterConfigs.forEach(filter => {
    if (!filter.field || !filter.value) return;
    if (!filtersByField[filter.field]) {
      filtersByField[filter.field] = { include: [], exclude: [] };
    }
    filtersByField[filter.field][filter.operator === 'include' ? 'include' : 'exclude'].push(filter);
  });

  return pieces.filter(piece => {
    // AND logic between different field groups
    return Object.keys(filtersByField).every(field => {
      const fieldFilters = filtersByField[field];
      const pieceValue = getPieceValue(piece, field);

      // OR logic for include conditions
      const includeMatch =
        fieldFilters.include.length === 0 ||
        fieldFilters.include.some(filter => pieceValue === filter.value);

      // AND logic for exclude conditions
      const excludeMatch = fieldFilters.exclude.every(
        filter => pieceValue !== filter.value
      );

      return includeMatch && excludeMatch;
    });
  });
}
