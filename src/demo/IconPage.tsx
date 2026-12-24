import React, { useMemo, useState } from 'react';
import {
  Card,
  MiuixIcons,
  type MiuixIconName,
  SearchBar,
  Slider,
  SmallTitle,
  useSnackbar,
} from '../miuix';

const ALL_ICON_NAMES = Object.keys(MiuixIcons) as MiuixIconName[];

export const IconPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [previewSize, setPreviewSize] = useState(26);
  const { showSnackbar } = useSnackbar();

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const names = q
      ? ALL_ICON_NAMES.filter((name) => name.toLowerCase().includes(q))
      : ALL_ICON_NAMES;
    const buckets = new Map<string, MiuixIconName[]>();
    for (const name of names) {
      const letter = name[0].toUpperCase();
      const bucket = buckets.get(letter);
      if (bucket) bucket.push(name);
      else buckets.set(letter, [name]);
    }
    return [...buckets.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [query]);

  const copyIcon = (name: MiuixIconName) => {
    const snippet = `<MiuixIcons.${name} />`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    showSnackbar(`已复制 ${snippet}`);
  };

  return (
    <div style={{ padding: '0 12px', marginTop: 8 }}>
      <Card insidePadding="12px 16px" style={{ marginBottom: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 4,
            fontSize: 15,
          }}
        >
          <span>图标预览大小</span>
          <span style={{ color: 'var(--miuix-on-surface-variant-summary)', fontVariantNumeric: 'tabular-nums' }}>
            {previewSize} px
          </span>
        </div>
        <Slider
          value={previewSize}
          onValueChange={(value) => setPreviewSize(Math.round(value))}
          min={20}
          max={40}
          step={1}
          ariaLabel="图标预览大小"
        />
      </Card>

      <div style={{ marginBottom: 12 }}>
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          placeholder="搜索 Miuix 图标"
        />
      </div>

      {groups.map(([letter, names]) => (
        <React.Fragment key={letter}>
          <SmallTitle text={letter} style={{ paddingLeft: 16 }} />
          <Card insidePadding={10} style={{ marginBottom: 12 }}>
            <div className="demo-icon-grid">
              {names.map((name) => {
                const Icon = MiuixIcons[name];
                return (
                  <button
                    key={name}
                    type="button"
                    className="demo-icon-tile miuix-pressable"
                    aria-label={`复制 ${name} 图标`}
                    onClick={() => copyIcon(name)}
                    title={`复制 <MiuixIcons.${name} />`}
                  >
                    <Icon size={previewSize} />
                    <span>{name}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </React.Fragment>
      ))}

      {groups.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--miuix-on-surface-variant-summary)' }}>
          没有找到匹配的图标
        </p>
      )}
    </div>
  );
};