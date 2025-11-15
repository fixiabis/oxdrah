export type PieceSymbol =
  | 'omu' | 'xro' | 'det' | 'rod' | 'ast' | 'hex'
  | 'ivo' | 'tov' | 'yax' | 'vez' | 'uyn' | 'mun'
  | 'sla' | 'pit' | 'edo' | 'kaz' | 'wir' | 'nuf';

export type PiecePoint = 1 | 2 | 3 | 4 | 5 | 6;

export type PieceDirection = 'top' | 'bottom' | 'left' | 'right';

export type PieceColor = 'crimson' | 'royalblue' | 'darkorange' | 'seagreen' | 'blueviolet' | 'sienna';

export type PieceSeries = 'oxdrah' | 'ityvum' | 'spekwn';

export type PieceBicolor = 'light' | 'dark';

export interface Piece {
  symbol: PieceSymbol;
  color: PieceColor;
  point: PiecePoint;
  serial: number;
  direction: PieceDirection[];
  series: PieceSeries;
  bicolor: PieceBicolor;
}

export interface PieceAppearance {
  version: 'v1' | 'v2';
  stripedCut: boolean;
  colorful: boolean;
}

export type SortField = 'symbol' | 'point' | 'direction' | 'serial' | 'bicolor' | 'color' | 'series';
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: SortField | '';
  order: SortOrder;
}

export type FilterOperator = 'include' | 'exclude';

export interface FilterConfig {
  field: SortField | '';
  operator: FilterOperator;
  value: string;
}

export interface PrintSettings {
  enabled: boolean;
  verticalGap: number;
  horizontalGap: number;
  verticalPadding: number;
  horizontalPadding: number;
  pageWidth: number;
  pageHeight: number;
  rowCount: number;
  columnCount: number;
  pageCount: number;
  background: 'white' | 'black';
}

export type DirectionType = '無向' | '一向' | '兩夾' | '兩面' | '三向' | '四向';
