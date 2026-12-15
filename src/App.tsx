/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AppTab,
  DisasterPoint,
  DistributionStatus,
  DonationRecord,
} from './types';
import {
  INITIAL_DISASTER_POINTS,
  INITIAL_DONATIONS,
} from './data/jakartaData';
import { BerandaView } from './components/BerandaView';
import { PetaView } from './components/PetaView';
import { LaporView } from './components/LaporView';
import { DonasiView } from './components/DonasiView';
import { RiwayatView } from './components/RiwayatView';
import { FloatingBottomNav } from './components/FloatingBottomNav';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('beranda');
  const [points, setPoints] = useState<DisasterPoint[]>(INITIAL_DISASTER_POINTS);
  const [donations, setDonations] = useState<DonationRecord[]>(INITIAL_DONATIONS);

  const [selectedMapPointId, setSelectedMapPointId] = useState<string | null>(null);
  const [focusMapPointId, setFocusMapPointId] = useState<string | null>(null);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    INITIAL_DISASTER_POINTS[0].id
  );

  const totalDonasi = useMemo(() => {
    return points.reduce((sum, p) => sum + p.terkumpulDana, 0);
  }, [points]);

  const totalDonatur = useMemo(() => {
    return 184 + donations.length;
  }, [donations.length]);

  const emergencyCount = useMemo(
    () => points.filter((p) => p.status === 'darurat').length,
    [points]
  );

  const handleSelectPointOnMap = (pointId: string) => {
    setFocusMapPointId(pointId);
    setSelectedMapPointId(pointId);
    setActiveTab('peta');
  };

  const handleDonateToPoint = (pointId: string) => {
    setSelectedCampaignId(pointId);
    setActiveTab('donasi');
  };

  const handleReportValidated = (newPoint: DisasterPoint) => {
    setPoints((prev) => [newPoint, ...prev]);
    setSelectedCampaignId(newPoint.id);
  };

  const handleCompleteDonation = (record: DonationRecord) => {
    setDonations((prev) => [record, ...prev]);

    setPoints((prev) =>
      prev.map((p) => {
        if (p.id !== record.campaignId) return p;

        if (record.jenis === 'uang' && record.nominal) {
          return {
            ...p,
            terkumpulDana: p.terkumpulDana + record.nominal,
          };
        }

        if (record.jenis === 'barang' && record.barang) {
          const updatedNeeds = p.kebutuhan.map((k) => {
            const match = record.barang?.find((b) => b.nama === k.nama);
            if (!match) return k;
            return {
              ...k,
              terkumpul: Math.min(k.target, k.terkumpul + match.jumlah),
            };
          });
          return {
            ...p,
            kebutuhan: updatedNeeds,
          };
        }

        return p;
      })
    );
  };

  const handleAdvanceStatus = (donationId: string) => {
    const order: DistributionStatus[] = ['Diterima', 'Diproses', 'Tersalurkan'];
    setDonations((prev) =>
      prev.map((d) => {
        if (d.id !== donationId) return d;
        const idx = order.indexOf(d.status);
        const nextStatus = order[Math.min(order.length - 1, idx + 1)];
        return {
          ...d,
          status: nextStatus,
          dokumentasi:
            nextStatus === 'Tersalurkan' && d.dokumentasi
              ? {
                  ...d.dokumentasi,
                  judul: `Bantuan Telah Disalurkan ke ${d.wilayah}`,
                  keterangan: `Paket bantuan dari ${d.donatur} sudah diterima warga terdampak di ${d.lokasi}.`,
                  waktu: 'Baru saja',
                }
              : d.dokumentasi,
        };
      })
    );
  };

  const navLinkClass = (tab: AppTab) =>
    `text-sm font-semibold transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${
      activeTab === tab
        ? 'text-[#B30008] border-[#B30008]'
        : 'text-[#4A1A1F]/75 border-transparent hover:text-[#4A1A1F]'
    }`;

  return (
    <div className="min-h-screen w-full bg-vanilla-grain flex flex-col">
      {/* Desktop & Laptop Top Navigation Bar (Strict 3-zone contract) */}
      <header className="hidden md:block sticky top-0 z-[1000] bg-[#FFF8E0]/95 backdrop-blur-sm border-b-2 border-[#4A1A1F]/10">
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('beranda')}
            className="font-display text-xl font-bold tracking-tight text-[#4A1A1F] whitespace-nowrap shrink-0 hover:text-[#B30008] transition-colors"
          >
            BantuBumi Jakarta
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav aria-label="Navigasi desktop" className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setActiveTab('beranda')}
              className={navLinkClass('beranda')}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('peta')}
              className={navLinkClass('peta')}
            >
              Peta Bencana
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('donasi')}
              className={navLinkClass('donasi')}
            >
              Donasi
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('riwayat')}
              className={navLinkClass('riwayat')}
            >
              Riwayat & Transparansi
            </button>
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('lapor')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 shadow-sticker-warm active:scale-95 ${
                activeTab === 'lapor'
                  ? 'bg-[#4A1A1F] text-[#FEE08E]'
                  : 'bg-[#B30008] text-[#FFF8E0] hover:bg-[#960007]'
              }`}
            >
              Lapor Bencana
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Content Canvas */}
      <main className="flex-1 w-full">
        {activeTab !== 'peta' ? (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'beranda' && (
              <BerandaView
                points={points}
                totalDonasi={totalDonasi}
                totalDonatur={totalDonatur}
                onNavigate={setActiveTab}
                onSelectPointOnMap={handleSelectPointOnMap}
                onDonateToPoint={handleDonateToPoint}
              />
            )}

            {activeTab === 'lapor' && (
              <LaporView
                onReportValidated={handleReportValidated}
                onViewPointOnMap={handleSelectPointOnMap}
                onGoToRiwayat={() => setActiveTab('riwayat')}
              />
            )}

            {activeTab === 'donasi' && (
              <DonasiView
                points={points}
                selectedCampaignId={selectedCampaignId}
                totalDonasiGlobal={totalDonasi}
                onSelectCampaign={setSelectedCampaignId}
                onCompleteDonation={handleCompleteDonation}
                onGoToRiwayat={() => setActiveTab('riwayat')}
              />
            )}

            {activeTab === 'riwayat' && (
              <RiwayatView
                donations={donations}
                totalDonasi={totalDonasi}
                totalPointsCount={points.length}
                onAdvanceStatus={handleAdvanceStatus}
                onDonateAgain={() => setActiveTab('donasi')}
                isActive={activeTab === 'riwayat'}
              />
            )}
          </motion.div>
        ) : (
          <PetaView
            points={points}
            selectedPointId={selectedMapPointId}
            focusPointId={focusMapPointId}
            onSelectPoint={setSelectedMapPointId}
            onClearFocus={() => setFocusMapPointId(null)}
            onDonateToPoint={handleDonateToPoint}
            onGoToRiwayat={() => setActiveTab('riwayat')}
            isActive={true}
          />
        )}
      </main>

      {/* Mobile Floating Pill Bottom Navigation */}
      <FloatingBottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        totalEmergencyCount={emergencyCount}
      />
    </div>
  );
}
