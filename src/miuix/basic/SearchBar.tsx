import React, { useState } from 'react';
import { ClearCircleIcon, SearchIcon } from '../icons/MiuixIcons';

export interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
  suggestions?: string[];
  onSuggestionSelect?: (suggestion: string) => void;
  onSearch?: (query: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  onQueryChange,
  placeholder = 'Search',
  suggestions = [],
  onSuggestionSelect,
  onSearch,
  className,
  style,
}) => {
  const [focused, setFocused] = useState(false);

  const visibleSuggestions = focused && query.trim().length > 0 ? suggestions : [];

  return (
    <div
      className={`miuix-searchbar${focused ? ' is-focused' : ''}${className ? ` ${className}` : ''}`}
      style={style}
    >
      <div className="miuix-searchbar-box">
        <SearchIcon size={18} color="var(--miuix-on-surface-container-high)" />
        <input
          type="search"
          className="miuix-searchbar-input"
          value={query}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
          onChange={(e) => onQueryChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 140)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onSearch?.(query);
            }
          }}
        />
        {query.length > 0 && (
          <button
            type="button"
            aria-label="清除搜索"
            onClick={() => onQueryChange('')}
            style={{
              border: 0,
              background: 'transparent',
              padding: 2,
              cursor: 'pointer',
              color: 'var(--miuix-on-surface-container-high)',
              display: 'flex',
            }}
          >
            <ClearCircleIcon size={18} />
          </button>
        )}
      </div>
      {visibleSuggestions.length > 0 && (
        <div className="miuix-searchbar-suggestions" role="listbox">
          {visibleSuggestions.map((item, idx) => (
            <button
              key={`${item}-${idx}`}
              type="button"
              role="option"
              className="miuix-searchbar-suggestion miuix-pressable"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onQueryChange(item);
                onSuggestionSelect?.(item);
                setFocused(false);
              }}
            >
              <SearchIcon size={16} color="var(--miuix-on-surface-variant-actions)" />
              <span>{item}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
