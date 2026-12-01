import React, { useState } from 'react';
import ResellerDealAnalyzer from './ResellerDealAnalyzer';
import {
  FUND_CHEAP,
  FUND_EXPENSIVE,
  GOLD_PRESETS,
  RELOAD_PRESETS,
  ITEM_PRESETS,
  RESELLER_CONFIG
} from '../constants/gameData';
import { formatNumber, formatRM } from '../utils/calculator';
import gemImg from '../assets/gem.png';
import luckcoinImg from '../assets/luckcoin.png';
import './SetupWizard.css';

export default function SetupWizard({
  targetType,
  setTargetType,
  targetQty,
  setTargetQty,
  gemPrice,
  setGemPrice,
  modalGold,
  setModalGold,
  useCheapFund,
  setUseCheapFund,
  useExpFund,
  setUseExpFund,
  useReloadEvent,
  setUseReloadEvent,
  reloadVoucher,
  setReloadVoucher,
  calc,
  onCopySummary,
  t
}) {
  // null = Step 1 (Primary Goal Selection)
  // 'luckcoin' = Branch B (Top-up & Spin Target Calculator)
  // 'reseller' = Branch A (Reseller Deal Analyzer)
  const [wizardPath, setWizardPath] = useState(null);

  const safeQty = targetQty === '' ? 0 : parseInt(targetQty, 10) || 0;
  const safeModalGold = modalGold === '' ? 0 : parseInt(modalGold, 10) || 0;
  const totalCoinsNeeded = targetType === 'spin' ? safeQty * 9 : null;
  const resellerExtraPrice = calc.extraGoldNeeded * RESELLER_CONFIG.targetRate;

  // Remaining gold balance after reaching target spin/gem goal
  const remainingGoldBalance = Math.max(0, calc.usableGold - calc.remainingItemsGold);
  const isSufficient = calc.extraGoldNeeded === 0;

  const handleSelectPath = (path) => {
    setWizardPath(path);
    if (path === 'luckcoin' && targetType !== 'spin') {
      setTargetType('spin');
      setTargetQty(440);
    }
  };

  const handleReset = () => {
    setWizardPath(null);
  };

  const handleNumericInput = (setter) => (e) => {
    const val = e.target.value;
    if (val === '') {
      setter('');
    } else {
      const parsed = parseInt(val, 10);
      setter(isNaN(parsed) ? '' : Math.max(0, parsed));
    }
  };

  // STEP 1: Primary Goal Selection
  if (wizardPath === null) {
    return (
      <div className="wizard-container">
        <div className="wizard-card wizard-step1-card">
          <div className="wizard-step-header">
            <span className="wizard-step-badge mono">STEP 1 OF 2</span>
            <h2 className="wizard-title">Apa yang anda ingin lakukan?</h2>
            <p className="wizard-subtitle">
              Pilih matlamat anda untuk memulakan pengiraan secara teratur.
            </p>
          </div>

          <div className="wizard-choice-grid">
            <button
              type="button"
              className="wizard-choice-card"
              onClick={() => handleSelectPath('luckcoin')}
            >
              <div className="wizard-choice-icons">
                <img src={luckcoinImg} alt="Luck Coin" className="wizard-choice-img" />
                <img src={gemImg} alt="Gem" className="wizard-choice-img" />
              </div>
              <div className="wizard-choice-content">
                <h3 className="wizard-choice-title">Beli Luck Coin / Gem</h3>
                <p className="wizard-choice-desc">
                  Top-up &amp; Spin Target Calculator — kira keperluan Gold, pilihan Fund, dan baki Gold.
                </p>
              </div>
              <span className="wizard-choice-arrow mono">→</span>
            </button>

            <button
              type="button"
              className="wizard-choice-card"
              onClick={() => handleSelectPath('reseller')}
            >
              <div className="wizard-choice-icons">
                <div className="wizard-choice-icon-badge mono">RM</div>
              </div>
              <div className="wizard-choice-content">
                <h3 className="wizard-choice-title">Beli Gold dengan Orang</h3>
                <p className="wizard-choice-desc">
                  Reseller Deal Analyzer — semak kadar harga, nilai pasaran, dan analisis keuntungan.
                </p>
              </div>
              <span className="wizard-choice-arrow mono">→</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // BRANCH A: Beli Gold dengan Orang (Reseller Deal Analyzer)
  if (wizardPath === 'reseller') {
    return (
      <div className="wizard-container">
        <div className="wizard-topbar">
          <button type="button" className="wizard-back-btn" onClick={handleReset}>
            ← Back / Reset
          </button>
          <span className="wizard-path-pill mono">Beli Gold dengan Orang</span>
        </div>
        <ResellerDealAnalyzer t={t} />
      </div>
    );
  }

  // BRANCH B: Beli Luck Coin / Gem (Sequential 4-Step Flow)
  return (
    <div className="wizard-container">
      <div className="wizard-topbar">
        <button type="button" className="wizard-back-btn" onClick={handleReset}>
          ← Back / Reset
        </button>
        <span className="wizard-path-pill mono">Beli Luck Coin / Gem</span>
      </div>

      <div className="wizard-flow-grid">
        {/* STEP 1: Target Spin Input */}
        <section className="wizard-card">
          <div className="wizard-card-head">
            <span className="wizard-num-badge mono">1</span>
            <div>
              <h3 className="wizard-card-title">Target Spin Input</h3>
              <p className="wizard-card-sub">Masukkan jumlah Spin atau Gem sasaran anda</p>
            </div>
            <div className="wizard-mode-toggle">
              <button
                type="button"
                className={`wizard-mode-btn ${targetType === 'spin' ? 'active' : ''}`}
                onClick={() => {
                  setTargetType('spin');
                  setTargetQty(440);
                }}
              >
                Spin
              </button>
              <button
                type="button"
                className={`wizard-mode-btn ${targetType === 'gem' ? 'active' : ''}`}
                onClick={() => {
                  setTargetType('gem');
                  setTargetQty(339);
                }}
              >
                Gem
              </button>
            </div>
          </div>

          <div className="wizard-input-row">
            <div className="wizard-input-group">
              <label className="wizard-label mono">
                {targetType === 'spin' ? 'TARGET SPIN' : 'TARGET GEM'}
              </label>
              <input
                type="number"
                min="0"
                value={targetQty}
                onChange={handleNumericInput(setTargetQty)}
                placeholder="0"
                className="wizard-input mono"
              />
            </div>

            {targetType === 'gem' && (
              <div className="wizard-input-group">
                <label className="wizard-label mono">HARGA / GEM (GOLD)</label>
                <input
                  type="number"
                  min="0"
                  value={gemPrice}
                  onChange={handleNumericInput(setGemPrice)}
                  placeholder="550"
                  className="wizard-input mono"
                />
              </div>
            )}
          </div>

          <div className="wizard-presets">
            {targetType === 'spin'
              ? [100, 220, 440, 880].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`wizard-preset-btn mono ${safeQty === val ? 'active' : ''}`}
                    onClick={() => setTargetQty(val)}
                  >
                    {val} Spins
                  </button>
                ))
              : ITEM_PRESETS.gem.map((p) => (
                  <button
                    key={p.val}
                    type="button"
                    className={`wizard-preset-btn mono ${safeQty === p.val ? 'active' : ''}`}
                    onClick={() => setTargetQty(p.val)}
                  >
                    {p.label}
                  </button>
                ))}
          </div>
        </section>

        {/* STEP 2: Auto-Calculate Required Gold */}
        <section className="wizard-card wizard-highlight-card">
          <div className="wizard-card-head">
            <span className="wizard-num-badge mono">2</span>
            <div>
              <h3 className="wizard-card-title">Total Gold Required</h3>
              <p className="wizard-card-sub">
                {targetType === 'spin'
                  ? `1 Spin = 9 Luck Coins = 270 Gold`
                  : `1 Gem = ${calc.unitPrice} Gold`}
              </p>
            </div>
          </div>

          <div className="wizard-metrics-row">
            <div className="wizard-metric-box">
              <span className="wizard-metric-label mono">TOTAL GOLD REQUIRED</span>
              <span className="wizard-metric-value mono text-accent">
                {formatNumber(calc.fullGoldCost)} G
              </span>
            </div>
            <div className="wizard-metric-box">
              <span className="wizard-metric-label mono">OFFICIAL VALUE</span>
              <span className="wizard-metric-value mono">
                {formatRM(calc.fullRMCost)}
              </span>
            </div>
            {totalCoinsNeeded !== null && (
              <div className="wizard-metric-box">
                <span className="wizard-metric-label mono">LUCK COINS</span>
                <span className="wizard-metric-value mono">
                  {formatNumber(totalCoinsNeeded)}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* STEP 3: Fund Tier Selection */}
        <section className="wizard-card">
          <div className="wizard-card-head">
            <span className="wizard-num-badge mono">3</span>
            <div>
              <h3 className="wizard-card-title">Fund Tier Selection</h3>
              <p className="wizard-card-sub">Pilih pakej Fund untuk menjana Voucher tambahan</p>
            </div>
          </div>

          <div className="wizard-fund-grid">
            <button
              type="button"
              className={`wizard-fund-card ${useCheapFund ? 'active' : ''}`}
              onClick={() => setUseCheapFund(!useCheapFund)}
            >
              <div className="wizard-fund-top">
                <span className="wizard-fund-name">Cheap Fund</span>
                <span className={`wizard-fund-status mono ${useCheapFund ? 'on' : ''}`}>
                  {useCheapFund ? 'SELECTED' : 'OFF'}
                </span>
              </div>
              <div className="wizard-fund-stats mono">
                <span>Cost: {formatNumber(FUND_CHEAP.cost)} G</span>
                <span className="text-green">+{formatNumber(FUND_CHEAP.voucher)} Vouchers</span>
              </div>
            </button>

            <button
              type="button"
              className={`wizard-fund-card ${useExpFund ? 'active' : ''}`}
              onClick={() => setUseExpFund(!useExpFund)}
            >
              <div className="wizard-fund-top">
                <span className="wizard-fund-name">Expensive Fund</span>
                <span className={`wizard-fund-status mono ${useExpFund ? 'on' : ''}`}>
                  {useExpFund ? 'SELECTED' : 'OFF'}
                </span>
              </div>
              <div className="wizard-fund-stats mono">
                <span>Cost: {formatNumber(FUND_EXPENSIVE.cost)} G</span>
                <span className="text-green">+{formatNumber(FUND_EXPENSIVE.voucher)} Vouchers</span>
              </div>
            </button>
          </div>

          {/* Optional Reload Event Voucher */}
          <div className="wizard-reload-row">
            <label className="wizard-checkbox-label">
              <input
                type="checkbox"
                checked={useReloadEvent}
                onChange={(e) => setUseReloadEvent(e.target.checked)}
              />
              <span>Reload Event Voucher</span>
            </label>
            {useReloadEvent && (
              <div className="wizard-reload-controls">
                <input
                  type="number"
                  min="0"
                  value={reloadVoucher}
                  onChange={handleNumericInput(setReloadVoucher)}
                  className="wizard-input-sm mono"
                />
                <div className="wizard-presets-inline">
                  {RELOAD_PRESETS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`wizard-preset-btn mono ${reloadVoucher === val ? 'active' : ''}`}
                      onClick={() => setReloadVoucher(val)}
                    >
                      {formatNumber(val)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="wizard-fund-summary mono">
            <span>Total Fund Cost: <strong>{formatNumber(calc.totalFundCost)} G</strong></span>
            <span>Total Vouchers: <strong className="text-green">{formatNumber(calc.totalVoucherYield)}</strong> (Covers {formatNumber(calc.coveredItems)} {calc.unitLabel}s)</span>
          </div>
        </section>

        {/* STEP 4: Top-Up Modal & Remaining Balance Output */}
        <section className="wizard-card">
          <div className="wizard-card-head">
            <span className="wizard-num-badge mono">4</span>
            <div>
              <h3 className="wizard-card-title">Top-Up Modal &amp; Baki Gold</h3>
              <p className="wizard-card-sub">Masukkan Modal Gold anda untuk melihat baki atau kekurangan</p>
            </div>
          </div>

          <div className="wizard-input-group">
            <label className="wizard-label mono">MODAL TOP-UP (GOLD)</label>
            <input
              type="number"
              min="0"
              value={modalGold}
              onChange={handleNumericInput(setModalGold)}
              placeholder="0"
              className="wizard-input mono"
            />
          </div>

          <div className="wizard-presets">
            {GOLD_PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                className={`wizard-preset-btn mono ${safeModalGold === val ? 'active' : ''}`}
                onClick={() => setModalGold(val)}
              >
                {formatNumber(val)} G
              </button>
            ))}
          </div>

          {/* Output Summary Box */}
          <div className={`wizard-output-box ${isSufficient ? 'sufficient' : 'insufficient'}`}>
            <div className="wizard-output-row">
              <span className="wizard-output-label">Usable Gold (Modal − Fund Cost)</span>
              <span className="wizard-output-val mono">{formatNumber(calc.usableGold)} G</span>
            </div>
            <div className="wizard-output-row">
              <span className="wizard-output-label">Remaining {calc.unitLabel}s Needed (After Vouchers)</span>
              <span className="wizard-output-val mono">
                {formatNumber(calc.remainingItems)} {calc.unitLabel}s ({formatNumber(calc.remainingItemsGold)} G)
              </span>
            </div>

            <div className="wizard-output-divider"></div>

            {isSufficient ? (
              <div className="wizard-output-highlight sufficient">
                <div>
                  <span className="wizard-highlight-title">Baki Gold Available</span>
                  <span className="wizard-highlight-sub">Modal mencukupi untuk capai sasaran!</span>
                </div>
                <span className="wizard-highlight-amount mono">{formatNumber(remainingGoldBalance)} G</span>
              </div>
            ) : (
              <div className="wizard-output-highlight insufficient">
                <div>
                  <span className="wizard-highlight-title">Modal Tidak Mencukupi (Shortfall)</span>
                  <span className="wizard-highlight-sub">
                    Official: {formatRM(calc.extraRMNeeded)} · Reseller Est: {formatRM(resellerExtraPrice)}
                  </span>
                </div>
                <span className="wizard-highlight-amount mono">-{formatNumber(calc.extraGoldNeeded)} G</span>
              </div>
            )}
          </div>

          <div className="wizard-actions-row">
            <button type="button" className="wizard-copy-btn" onClick={onCopySummary}>
              Copy Calculation Summary
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
