import React from 'react';
import { Home, Map, Camera, HeartHandshake, ClipboardList } from 'lucide-react';
import { AppTab } from '../types';

interface FloatingBottomNavProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  totalEmergencyCount: number;
}

export const FloatingBottomNav: React.FC<FloatingBottomNavProps> = ({
  activeTab,
  onChangeTab,
  totalEmergencyCount,
}) => {
  const sideBtnClass = (tab: AppTab) =>
    `relative flex flex-col items-center justify-center min-w-[52px] min-h-[46px] px-1.5 rounded-full transition-all duration-150 active:scale-95 ${
      activeTab === tab
        ? 'text-[#B30008] bg-[#FEE08E]/70 font-bold'
        : 'text-[#4A1A1F]/70 hover:text-[#4A1A1F] font-medium'
    }`;

  return (
    <nav
      aria-label="Navigasi utama"
      className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-24px)] max-w-[380px] pointer-events-auto"
    >
      <div className="bg-[#FFF8E0]/95 backdrop-blur-sm border-2 border-[#4A1A1F]/15 rounded-full px-2.5 py-1.5 shadow-sticker flex items-center justify-between">
        <button
          type="button"
          onClick={() => onChangeTab('beranda')}
          className={sideBtnClass('beranda')}
        >
          <Home className="w-[19px] h-[19px]" strokeWidth={activeTab === 'beranda' ? 2.4 : 1.9} />
          <span className="text-[10px] leading-tight mt-0.5 whitespace-nowrap">Beranda</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab('peta')}
          className={sideBtnClass('peta')}
        >
          <div className="relative">
            <Map className="w-[19px] h-[19px]" strokeWidth={activeTab === 'peta' ? 2.4 : 1.9} />
            {totalEmergencyCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-[#B30008] text-[#FFF8E0] text-[9px] font-bold px-1 rounded-full leading-[14px] min-w-[14px] text-center">
                {totalEmergencyCount}
              </span>
            )}
          </div>
          <span className="text-[10px] leading-tight mt-0.5 whitespace-nowrap">Peta</span>
        </button>

        {/* Elevated Center Lapor Button */}
        <button
          type="button"
          onClick={() => onChangeTab('lapor')}
          aria-label="Lapor Bencana"
          className={`-mt-6 flex flex-col items-center justify-center w-[62px] h-[62px] rounded-full border-[3px] border-[#FFF8E0] transition-transform duration-150 active:scale-90 shadow-sticker-warm ${
            activeTab === 'lapor'
              ? 'bg-[#4A1A1F] text-[#FEE08E] scale-105'
              : 'bg-[#B30008] text-[#FFF8E0] hover:bg-[#990007]'
          }`}
        >
          <Camera className="w-5 h-5" strokeWidth={2.3} />
          <span className="text-[10px] font-bold tracking-tight mt-0.5 whitespace-nowrap">
            Lapor
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab('donasi')}
          className={sideBtnClass('donasi')}
        >
          <HeartHandshake
            className="w-[19px] h-[19px]"
            strokeWidth={activeTab === 'donasi' ? 2.4 : 1.9}
          />
          <span className="text-[10px] leading-tight mt-0.5 whitespace-nowrap">Donasi</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab('riwayat')}
          className={sideBtnClass('riwayat')}
        >
          <ClipboardList
            className="w-[19px] h-[19px]"
            strokeWidth={activeTab === 'riwayat' ? 2.4 : 1.9}
          />
          <span className="text-[10px] leading-tight mt-0.5 whitespace-nowrap">Riwayat</span>
        </button>
      </div>
    </nav>
  );
};
