import type { Piece, PieceAppearance } from '../lib/types';
import { SymbolIcons, PointIcons, CornerBorderIcons } from './icons';
import { SERIES_ARRAY } from '../lib/constants';

interface PieceCardProps {
  piece: Piece;
  appearance: PieceAppearance;
}

export function PieceCard({ piece, appearance }: PieceCardProps) {
  const { version, stripedCut, colorful } = appearance;
  const SymbolIcon = SymbolIcons[piece.symbol];
  const PointIcon = PointIcons[piece.point];

  if (version === 'v1') {
    // V1: colorful changes text/icon color, background stays black/white
    const textColor = colorful ? piece.color : piece.bicolor === 'dark' ? 'white' : 'black';

    return (
      <div className="piece-flip-wrapper w-[4.8cm] h-[4.8cm] relative">
        <div className="piece-faces relative w-full h-full transition-transform duration-500 transform-3d">
          <div
            className={`
              piece relative w-full h-full rounded-[0.4cm] flex items-center justify-center overflow-hidden
              ${piece.bicolor === 'dark' ? 'bg-black' : 'bg-white'}
              z-10
            `}
            style={{ color: textColor }}
          >
            {/* Symbol */}
            <div
              className={`
                w-[2.2cm] h-[2.2cm] relative
                ${stripedCut ? 'striped-cut' : ''}
              `}
            >
              <SymbolIcon className="w-full h-full" />
            </div>

            {/* Point */}
            <div className="absolute bottom-[0.4cm] left-[0.4cm] w-[1cm] h-[1cm] rotate-180">
              <PointIcon className="w-full h-full" />
            </div>

            {/* Direction Links */}
            {piece.direction.map((dir) => (
              <div
                key={dir}
                className={`
                  absolute bg-current opacity-75
                  ${dir === 'top' ? 'top-0 left-1/2 -translate-x-1/2 w-[0.35cm] h-[0.7cm]' : ''}
                  ${dir === 'bottom' ? 'bottom-0 left-1/2 -translate-x-1/2 w-[0.35cm] h-[0.7cm]' : ''}
                  ${dir === 'left' ? 'left-0 top-1/2 -translate-y-1/2 w-[0.7cm] h-[0.35cm]' : ''}
                  ${dir === 'right' ? 'right-0 top-1/2 -translate-y-1/2 w-[0.7cm] h-[0.35cm]' : ''}
                `}
              />
            ))}

            {/* Serial */}
            <div className="absolute top-[0.4cm] right-[0.4cm] w-[1cm] h-[1cm] flex items-center justify-center text-[0.4cm] font-mono select-none">
              {piece.serial}
            </div>
          </div>

          {/* Back Face */}
          <div className="piece-back absolute inset-0 w-full h-full bg-gray-700 rounded-[0.4cm] flex items-center justify-center text-white font-bold text-[0.6cm] transform-[rotateY(180deg)] backface-hidden z-1">
            OXDRAH
          </div>
        </div>
      </div>
    );
  }

  // Version 2: colorful changes background color, text stays black/white based on bicolor
  const seriesIndex = SERIES_ARRAY.indexOf(piece.series);
  const CornerIcon = CornerBorderIcons[(seriesIndex + 1) as 1 | 2 | 3];

  const corners = [
    {
      name: 'top-right',
      symbolRotate: '-rotate-90',
      pointRotate: 'rotate-0',
      serialRotate: 'rotate-90',
      borderRotate: 'rotate-0',
      symbolPos: 'top-[0.3cm] right-[0.3cm]',
      pointPos: 'top-[calc(0.3cm+0.7cm)] right-[0.3cm]',
      serialPos: 'top-[0.3cm] right-[calc(0.3cm+0.7cm)]',
      borderPos: 'top-[1cm] right-[1cm]',
    },
    {
      name: 'bottom-left',
      symbolRotate: 'rotate-90',
      pointRotate: 'rotate-180',
      serialRotate: '-rotate-90',
      borderRotate: 'rotate-180',
      symbolPos: 'bottom-[0.3cm] left-[0.3cm]',
      pointPos: 'bottom-[calc(0.3cm+0.7cm)] left-[0.3cm]',
      serialPos: 'bottom-[0.3cm] left-[calc(0.3cm+0.7cm)]',
      borderPos: 'bottom-[1cm] left-[1cm]',
    },
    {
      name: 'top-left',
      symbolRotate: 'rotate-0',
      pointRotate: '-rotate-90',
      serialRotate: 'rotate-0',
      borderRotate: '-rotate-90',
      symbolPos: 'top-[0.3cm] left-[0.3cm]',
      pointPos: 'top-[0.3cm] left-[calc(0.3cm+0.7cm)]',
      serialPos: 'top-[calc(0.3cm+0.7cm)] left-[0.3cm]',
      borderPos: 'top-[1cm] left-[1cm]',
    },
    {
      name: 'bottom-right',
      symbolRotate: 'rotate-180',
      pointRotate: 'rotate-90',
      serialRotate: 'rotate-180',
      borderRotate: 'rotate-90',
      symbolPos: 'bottom-[0.3cm] right-[0.3cm]',
      pointPos: 'bottom-[0.3cm] right-[calc(0.3cm+0.7cm)]',
      serialPos: 'bottom-[calc(0.3cm+0.7cm)] right-[0.3cm]',
      borderPos: 'bottom-[1cm] right-[1cm]',
    },
  ];

  const textColor = colorful ? piece.color : piece.bicolor === 'dark' ? 'white' : 'black';

  return (
    <div className="piece-flip-wrapper w-[4.8cm] h-[4.8cm] relative">
      <div className="piece-faces relative w-full h-full transition-transform duration-500 transform-3d">
        <div
          className={`
            piece relative w-full h-full rounded-[0.4cm] flex items-center justify-center overflow-hidden
            ${piece.bicolor === 'dark' ? 'bg-black' : 'bg-white'}
            z-10
          `}
          style={{ color: textColor }}
        >
          {/* Center Symbol */}
          <div
            className={`
              w-[2.2cm] h-[2.2cm] relative
              ${stripedCut ? 'striped-cut' : ''}
            `}
          >
            <SymbolIcon className="w-full h-full" />
          </div>

          {/* Corner decorations */}
          {corners.map((corner) => (
            <div key={corner.name}>
              {/* Symbol */}
              <div className={`absolute w-[0.6cm] h-[0.6cm] ${corner.symbolPos} ${corner.symbolRotate}`}>
                <SymbolIcon className="w-full h-full" />
              </div>

              {/* Point */}
              <div className={`absolute w-[0.6cm] h-[0.6cm] ${corner.pointPos} ${corner.pointRotate}`}>
                <PointIcon className="w-full h-full" />
              </div>

              {/* Serial */}
              <div
                className={`absolute w-[0.6cm] h-[0.6cm] ${corner.serialPos} ${corner.serialRotate} flex items-center justify-center text-[0.5cm] font-mono select-none`}
              >
                {piece.serial}
              </div>

              {/* Corner Border */}
              <div className={`absolute w-[0.6cm] h-[0.6cm] ${corner.borderPos} ${corner.borderRotate}`}>
                <CornerIcon className="w-full h-full" />
              </div>
            </div>
          ))}

          {/* Direction Links */}
          {piece.direction.map((dir) => (
            <div
              key={dir}
              className={`
                absolute bg-current opacity-75
                ${dir === 'top' ? 'top-0 left-1/2 -translate-x-1/2 w-[0.35cm] h-[0.7cm]' : ''}
                ${dir === 'bottom' ? 'bottom-0 left-1/2 -translate-x-1/2 w-[0.35cm] h-[0.7cm]' : ''}
                ${dir === 'left' ? 'left-0 top-1/2 -translate-y-1/2 w-[0.7cm] h-[0.35cm]' : ''}
                ${dir === 'right' ? 'right-0 top-1/2 -translate-y-1/2 w-[0.7cm] h-[0.35cm]' : ''}
              `}
            />
          ))}
        </div>

        {/* Back Face */}
        <div className="piece-back absolute inset-0 w-full h-full bg-gray-700 rounded-[0.4cm] flex items-center justify-center text-white font-bold text-[0.6cm] transform-[rotateY(180deg)] backface-hidden z-1">
          OXDRAH
        </div>
      </div>
    </div>
  );
}
