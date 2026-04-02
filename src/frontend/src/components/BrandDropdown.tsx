import { ChevronDown, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONE_BRANDS } from "../data/brands";

interface BrandDropdownProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  "data-ocid"?: string;
}

export function BrandDropdown({
  value,
  onChange,
  placeholder = "Select Phone Brand",
  className = "",
  "data-ocid": dataOcid,
}: BrandDropdownProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = PHONE_BRANDS.filter((b) =>
    b.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open && searchRef.current) {
      searchRef.current.focus();
    }
  }, [open]);

  function handleSelect(brand: string) {
    onChange(brand);
    setOpen(false);
    setSearch("");
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    onChange("");
    setSearch("");
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      data-ocid={dataOcid}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-[oklch(0.88_0.02_240)] bg-white text-left text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.13_195)] transition-shadow"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span
          className={
            value
              ? "text-[oklch(0.15_0.025_240)]"
              : "text-[oklch(0.55_0.02_240)]"
          }
        >
          {value || placeholder}
        </span>
        <span className="flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="p-0.5 rounded hover:bg-gray-100 text-gray-400"
              aria-label="Clear selection"
            >
              <X size={14} />
            </button>
          )}
          <ChevronDown
            size={16}
            className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-[oklch(0.88_0.02_240)] rounded-xl shadow-xl overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <div className="flex items-center gap-2 px-2 py-1.5 bg-gray-50 rounded-lg">
              <Search size={14} className="text-gray-400 flex-shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search brands..."
                className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
              />
            </div>
          </div>
          <div className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <div className="px-4 py-2.5 text-sm text-gray-400">
                No brands found
              </div>
            ) : (
              filtered.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => handleSelect(brand)}
                  className={`w-full text-left px-4 py-2 text-sm cursor-pointer transition-colors hover:bg-[oklch(0.62_0.13_195_/_0.08)] ${
                    value === brand
                      ? "bg-[oklch(0.62_0.13_195_/_0.12)] text-[oklch(0.45_0.14_195)] font-medium"
                      : "text-[oklch(0.2_0.025_240)]"
                  }`}
                >
                  {brand}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
