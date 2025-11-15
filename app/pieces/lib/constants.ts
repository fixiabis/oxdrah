import type { PieceSymbol, PiecePoint, PieceColor, PieceDirection, PieceSeries } from './types';

export const SYMBOLS: PieceSymbol[] = [
  'omu', 'xro', 'det', 'rod', 'ast', 'hex',
  'ivo', 'tov', 'yax', 'vez', 'uyn', 'mun',
  'sla', 'pit', 'edo', 'kaz', 'wir', 'nuf',
];

export const POINTS: PiecePoint[] = [1, 2, 3, 4, 5, 6];

export const DIRECTION_ARRAYS: PieceDirection[][][] = [
  [[], [], [], [], [], []],
  [['top'], ['bottom'], ['left'], ['right'], ['bottom'], ['right']],
  [
    ['top', 'left'],
    ['top', 'right'],
    ['bottom', 'left'],
    ['bottom', 'right'],
    ['bottom', 'left'],
    ['top', 'right'],
  ],
  [
    ['top', 'bottom'],
    ['top', 'bottom'],
    ['left', 'right'],
    ['left', 'right'],
    ['left', 'right'],
    ['top', 'bottom'],
  ],
  [
    ['top', 'bottom', 'right'],
    ['top', 'bottom', 'left'],
    ['top', 'left', 'right'],
    ['bottom', 'left', 'right'],
    ['top', 'left', 'right'],
    ['top', 'bottom', 'left'],
  ],
  [
    ['top', 'bottom', 'left', 'right'],
    ['top', 'bottom', 'left', 'right'],
    ['top', 'bottom', 'left', 'right'],
    ['top', 'bottom', 'left', 'right'],
    ['top', 'bottom', 'left', 'right'],
    ['top', 'bottom', 'left', 'right'],
  ],
] as const;

export const COLORS: PieceColor[] = ['crimson', 'royalblue', 'darkorange', 'seagreen', 'blueviolet', 'sienna'];

export const COLOR_NAMES = ['紅', '藍', '橙', '綠', '紫', '棕'];

export const SERIES_ARRAY: PieceSeries[] = ['oxdrah', 'ityvum', 'spekwn'];

export const SERIES_NAMES = ['奧斯達', '伊緹兀', '斯培坤'];

export const SYMBOL_NAMES: Record<PieceSymbol, string> = {
  omu: '圈圈',
  xro: '交叉',
  det: '三角',
  rod: '方形',
  ast: '五芒',
  hex: '六邊',
  ivo: '斜線',
  tov: '加號',
  yax: '星號',
  vez: '菱形',
  uyn: '五邊',
  mun: '六芒',
  sla: '閃電',
  pit: '圈線',
  edo: '雙十',
  kaz: '米字',
  wir: '菱線',
  nuf: '方叉',
};
