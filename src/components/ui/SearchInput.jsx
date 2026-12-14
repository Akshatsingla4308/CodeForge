import React from "react";
import { Search, X } from "lucide-react";

export const SearchInput = ({
  value = "",
  onChange,
  onClear,
  placeholder = "Search...",
  ariaLabel = "Search",
  shortcut = "",
  className = ""
}) => {
  return (
    <div className={`search-box ${className}`.trim()}>
      <Search size={15} className="cf-search-icon" aria-hidden="true" />
      <input
        type="text"
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="search-input"
      />
      {value ? (
        <button
          type="button"
          className="cf-search-clear"
          aria-label="Clear search"
          onClick={() => {
            if (onClear) onClear();
            else onChange?.({ target: { value: "" } });
          }}
        >
          <X size={13} />
        </button>
      ) : shortcut ? (
        <kbd className="cf-kbd hide-sm">{shortcut}</kbd>
      ) : null}
    </div>
  );
};
