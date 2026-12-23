import React, { useMemo, useState } from 'react';
import {
  Card,
  MiuixIcons,
  type MiuixIconName,
  SearchBar,
  SmallTitle,
  TopAppBar,
  useSnackbar,
} from '../miuix';

export interface IconPageProps {}

const ALL_ICON_NAMES = Object.keys(MiuixIcons) as MiuixIconName[];

export const IconPage: React.FC<IconPageProps> = () => {
  const [query, setQuery] = useState('');
  const { showSnackbar } = useSnackbar();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ICON_NAMES;
    return ALL_ICON_NAMES.filter((name) => name.toLowerCase().includes(q));
  }, [query]);

  const copyIcon = (name: MiuixIconName) => {
    const snippet = `<${name}Icon />`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    showSnackbar(`已复制 ${snippet}`);
  };

  return (
    <div style={{ padding: '0 12px' }}>
        <div style={{ margin: '8px 0 12px' }}>
          <SearchBar query={query} onQueryChange={setQuery} placeholder="搜索 Miuix 图标" />
        </div>

        <SmallTitle text={`Miuix 图标（${filtered.length}）`} style={{ paddingLeft: 16 }} />
        <Card insidePadding={12} style={{ marginBottom: 16 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 8,
            }}
          >
            {filtered.map((name) => {
              const Icon = MiuixIcons[name];
              return (
                <button
                  key={name}
                  type="button"
                  className="miuix-pressable"
                  onClick={() => copyIcon(name)}
                  style={{
                    border: 0,
                    background: 'var(--miuix-surface)',
                    borderRadius: 14,
                    padding: '14px 6px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    color: 'var(--miuix-on-surface)',
                  }}
                >
                  <Icon size={24} />
                  <span
                    style={{
                      fontSize: 11,
                      color: 'var(--miuix-on-surface-variant-summary)',
                      maxWidth: '100%',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
  );
};
