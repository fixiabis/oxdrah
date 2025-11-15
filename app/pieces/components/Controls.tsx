'use client';

import type { PieceAppearance, SortConfig, FilterConfig, SortField } from '../lib/types';
import { SYMBOLS, POINTS, COLORS, COLOR_NAMES, SERIES_ARRAY, SERIES_NAMES, SYMBOL_NAMES } from '../lib/constants';

interface AppearanceControlsProps {
  appearance: PieceAppearance;
  onChange: (appearance: PieceAppearance) => void;
}

export function AppearanceControls({ appearance, onChange }: AppearanceControlsProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <label className="block text-sm font-medium mb-2">外觀選擇</label>
      <div className="flex gap-4 flex-wrap">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={appearance.stripedCut}
            onChange={e => onChange({ ...appearance, stripedCut: e.target.checked })}
            className="rounded"
          />
          <span>刻痕</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={appearance.colorful}
            onChange={e => onChange({ ...appearance, colorful: e.target.checked })}
            className="rounded"
          />
          <span>彩色</span>
        </label>
        <select
          value={appearance.version}
          onChange={e => onChange({ ...appearance, version: e.target.value as 'v1' | 'v2' })}
          className="px-3 py-1 border rounded"
        >
          <option value="v1">版本 1</option>
          <option value="v2">版本 2</option>
        </select>
      </div>
    </div>
  );
}

interface SortControlsProps {
  sortConfigs: SortConfig[];
  onChange: (configs: SortConfig[]) => void;
}

export function SortControls({ sortConfigs, onChange }: SortControlsProps) {
  const addSort = () => {
    onChange([...sortConfigs, { field: '', order: 'asc' }]);
  };

  const removeSort = (index: number) => {
    onChange(sortConfigs.filter((_, i) => i !== index));
  };

  const updateSort = (index: number, config: SortConfig) => {
    const newConfigs = [...sortConfigs];
    newConfigs[index] = config;
    onChange(newConfigs);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newConfigs = [...sortConfigs];
    [newConfigs[index - 1], newConfigs[index]] = [newConfigs[index], newConfigs[index - 1]];
    onChange(newConfigs);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium">排序設定</h3>
        <button
          onClick={addSort}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          新增排序條件
        </button>
      </div>
      <div className="space-y-2">
        {sortConfigs.map((config, index) => (
          <div key={index} className="flex gap-2 items-center">
            <span className="text-sm">{index + 1}:</span>
            <select
              value={config.field}
              onChange={e => updateSort(index, { ...config, field: e.target.value as SortField | '' })}
              className="px-2 py-1 border rounded text-sm"
            >
              <option value="">選擇</option>
              <option value="series">系列</option>
              <option value="color">顏色</option>
              <option value="symbol">符號</option>
              <option value="point">點數</option>
              <option value="direction">向位</option>
              <option value="serial">序列</option>
              <option value="bicolor">底色</option>
            </select>
            <select
              value={config.order}
              onChange={e => updateSort(index, { ...config, order: e.target.value as 'asc' | 'desc' })}
              className="px-2 py-1 border rounded text-sm"
            >
              <option value="asc">正序</option>
              <option value="desc">倒序</option>
            </select>
            <button
              onClick={() => moveUp(index)}
              disabled={index === 0}
              className="px-2 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50 text-sm"
            >
              往上
            </button>
            <button
              onClick={() => removeSort(index)}
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
            >
              刪除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

interface FilterControlsProps {
  filterConfigs: FilterConfig[];
  onChange: (configs: FilterConfig[]) => void;
}

export function FilterControls({ filterConfigs, onChange }: FilterControlsProps) {
  const addFilter = () => {
    onChange([...filterConfigs, { field: '', operator: 'include', value: '' }]);
  };

  const removeFilter = (index: number) => {
    onChange(filterConfigs.filter((_, i) => i !== index));
  };

  const updateFilter = (index: number, config: FilterConfig) => {
    const newConfigs = [...filterConfigs];
    newConfigs[index] = config;
    onChange(newConfigs);
  };

  const getValueOptions = (field: string) => {
    switch (field) {
      case 'symbol':
        return SYMBOLS.map(sym => ({ value: sym, label: SYMBOL_NAMES[sym] }));
      case 'point':
        return POINTS.map(pt => ({ value: pt.toString(), label: pt.toString() }));
      case 'direction':
        return [
          { value: '無向', label: '無向' },
          { value: '一向', label: '一向' },
          { value: '兩夾', label: '兩夾' },
          { value: '兩面', label: '兩面' },
          { value: '三向', label: '三向' },
          { value: '四向', label: '四向' },
        ];
      case 'serial':
        return Array.from({ length: 36 }, (_, i) => ({
          value: (i + 1).toString(),
          label: (i + 1).toString(),
        }));
      case 'color':
        return COLORS.map((color, i) => ({ value: color, label: COLOR_NAMES[i] }));
      case 'series':
        return SERIES_ARRAY.map((series, i) => ({ value: series, label: SERIES_NAMES[i] }));
      case 'bicolor':
        return [
          { value: 'light', label: '白色' },
          { value: 'dark', label: '黑色' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium">過濾設定</h3>
        <button
          onClick={addFilter}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          新增過濾條件
        </button>
      </div>
      <div className="space-y-2">
        {filterConfigs.map((config, index) => (
          <div key={index} className="flex gap-2 items-center">
            <select
              value={config.field}
              onChange={e =>
                updateFilter(index, { ...config, field: e.target.value as SortField | '', value: '' })
              }
              className="px-2 py-1 border rounded text-sm"
            >
              <option value="">選擇</option>
              <option value="series">系列</option>
              <option value="color">顏色</option>
              <option value="symbol">符號</option>
              <option value="point">點數</option>
              <option value="direction">向位</option>
              <option value="serial">序列</option>
              <option value="bicolor">底色</option>
            </select>
            <select
              value={config.operator}
              onChange={e => updateFilter(index, { ...config, operator: e.target.value as 'include' | 'exclude' })}
              className="px-2 py-1 border rounded text-sm"
            >
              <option value="include">包含</option>
              <option value="exclude">不含</option>
            </select>
            <select
              value={config.value}
              onChange={e => updateFilter(index, { ...config, value: e.target.value })}
              disabled={!config.field}
              className="px-2 py-1 border rounded text-sm disabled:opacity-50"
            >
              <option value="">尚未選擇</option>
              {config.field &&
                getValueOptions(config.field).map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
            </select>
            <button
              onClick={() => removeFilter(index)}
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
            >
              刪除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
