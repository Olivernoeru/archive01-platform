import React from 'react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, onLogout }) => {
  return (
    <header className="h-16 w-full border-b border-hairline flex items-center justify-between shrink-0 px-5 md:px-12 bg-obsidian">
      {/* Left: Wordmark & Admin tag */}
      <div className="flex items-center whitespace-nowrap shrink-0">
        <span className="font-syne font-bold text-base sm:text-lg tracking-tighthead text-platinum whitespace-nowrap">
          ARCHIVE / 01
        </span>
        <span className="whitespace-nowrap text-[10px] font-space tracking-widesttag uppercase border border-hairline-strong px-1.5 py-0.5 ml-3 text-muted leading-none">
          ADMIN
        </span>
      </div>

      {/* Center: Navigation Tabs */}
      <nav className="flex items-center h-full gap-6 md:gap-8" aria-label="Navigasi utama">
        <button
          type="button"
          onClick={() => onTabChange('produk')}
          aria-current={activeTab === 'produk' ? 'page' : undefined}
          className={`h-full flex items-center font-space text-xs uppercase tracking-widesttag transition-colors border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'produk'
              ? 'text-platinum border-platinum font-semibold'
              : 'text-muted border-transparent hover:text-platinum'
          }`}
        >
          PRODUK
        </button>
        <button
          type="button"
          onClick={() => onTabChange('kategori')}
          aria-current={activeTab === 'kategori' ? 'page' : undefined}
          className={`h-full flex items-center font-space text-xs uppercase tracking-widesttag transition-colors border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'kategori'
              ? 'text-platinum border-platinum font-semibold'
              : 'text-muted border-transparent hover:text-platinum'
          }`}
        >
          KATEGORI
        </button>
      </nav>

      {/* Right: Logout */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onLogout}
          className="font-space uppercase text-xs tracking-widesttag text-muted hover:text-platinum transition-colors bg-transparent border-none p-1 cursor-pointer whitespace-nowrap"
        >
          LOGOUT
        </button>
      </div>
    </header>
  );
};
