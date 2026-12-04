import React, { useState } from 'react';
import { formatNumber, formatRM } from '../utils/calculator';
import { RM_PER_GOLD, RESELLER_CONFIG, FUND_CHEAP, FUND_EXPENSIVE } from '../constants/gameData';
import { translations } from '../constants/translations';
import ResellerDealAnalyzer from './ResellerDealAnalyzer';
import gemImg from '../assets/gem.png';
import luckcoinImg from '../assets/luckcoin.png';
import './SetupWizardModal.css';

const WIZARD_COPY = {
  en: {
    title: 'MAT2 Setup Wizard',
    stepOf: (s) => `Step ${s} of 5`,
    back: 'Back',
    next: 'Next',
    seeSummary: 'See Summary',
    startOver: 'Start Over',
    copySummary: 'Copy Summary',
    // Step 1
    s1Title: 'What do you want to buy?',
    s1Sub: 'Pick your target item and how many you need.',
    gemsTitle: 'Gems',
    gemsDesc: '500G / 550G / 600G per Gem',
    spinsTitle: 'Spins / Luck Coins',
    spinsDesc: '1 Spin = 9 Luck Coins (270G)',
    gemPriceLabel: 'Gem Unit Price',
    gemPriceCustomPlaceholder: 'Custom price per Gem (e.g. 520)',
    qtyLabel: 'Target Quantity',
    // Step 2
    s2Title: 'Full Spin & Starting Gem Setup',
    s2Sub: 'Pick your 1st spin starting gems and how many full spins you want.',
    s2Q1Label: '1. 1st Spin Starts With How Many Gems?',
    s2Q2Label: '2. How Many Full Spins Do You Want?',
    s2CustomSpinPlaceholder: 'Custom spins (e.g. 4)',
    s2SpinLabel: (n) => `${n}x Full ${n === 1 ? 'Spin' : 'Spins'}`,
    s2PreviewText: (base, count, total) =>
      `${formatNumber(base)} Gems × ${count} Full ${count === 1 ? 'Spin' : 'Spins'} = ${formatNumber(total)} Total Gems Needed`,
    s2SpinNote: 'You selected Spins / Luck Coins in Step 1. This calculator is for Gem-based spin events — you can proceed directly to Step 3.',
    // Step 3
    s3Title: 'Starting Modal Gold',
    s3Sub: 'How much Gold do you already have (or plan to start with)?',
    customGoldLabel: 'Or enter custom Gold amount:',
    rmEquiv: 'RM Equivalent (Official Rate):',
    // Step 4
    s4Title: 'Active Funds & Reload Event Vouchers',
    s4Sub: 'Toggle any active funds or bonus vouchers you have.',
    fundCheapTitle: 'Active Fund Cheap',
    fundCheapDesc: '-3,400 Gold cost → +17,000 Gold Vouchers',
    fundExpTitle: 'Active Fund Expensive',
    fundExpDesc: '-34,400 Gold cost → +85,000 Gold Vouchers',
    reloadTitle: 'Reload Event / Reward Voucher (Topup Event)',
    reloadExplain:
      'Free bonus vouchers earned when your top-up hits the current reload event milestone (e.g., topping up 1k / event tier grants free Gold Vouchers to cover item costs).',
    reloadCustomLabel: 'Custom Reload Vouchers:',
    // Step 5
    s5Title: 'Your Simple Receipt',
    s5Sub: 'Everything you need to know at a glance.',
    targetLabel: 'Target',
    totalCashTitle: 'Total Cash Outflow',
    startingModalLabel: 'Starting Modal Cost',
    extraTopupLabel: 'Extra Top-Up Needed',
    officialRateLabel: 'Official Store (@ RM0.0216/G)',
    resellerRateLabel: 'Reseller Rate (@ RM650/50k)',
    saveLabel: 'You Save',
    totalPayLabel: 'TOTAL RM TO PAY (Official)',
    totalPayResellerLabel: 'TOTAL RM TO PAY (If Reseller Extra)',
    statusTitle: 'Item & Gold Balance Status',
    allCoveredText: (qty, item) => `All ${formatNumber(qty)} ${item} are 100% covered!`,
    trueLeftoverLabel: 'Leftover Gold',
    leftoverNoteZero: '0 Gold left — every single Gold coin was used to buy your target items.',
    leftoverNoteSurplus: 'Surplus real Gold remaining AFTER all target items are 100% bought.',
    voucherDustLabel: 'Leftover Gold Vouchers',
    voucherDustValue: (val) => `${formatNumber(val)} Gold Vouchers remaining`,
    voucherDustNote: 'Unspent Gold Vouchers smaller than 1 item cost (cannot be combined with real Gold).',
    noExtraNeeded: '0 Gold (No extra top-up needed!)',
    eachLabel: 'each'
  },
  bm: {
    title: 'Setup Wizard MAT2',
    stepOf: (s) => `Langkah ${s} daripada 5`,
    back: 'Kembali',
    next: 'Seterusnya',
    seeSummary: 'Lihat Ringkasan',
    startOver: 'Mula Semula',
    copySummary: 'Salin Ringkasan',
    // Step 1
    s1Title: 'Nak beli apa?',
    s1Sub: 'Pilih item target dan jumlah yang anda nak beli.',
    gemsTitle: 'Gems',
    gemsDesc: '500G / 550G / 600G setiap Gem',
    spinsTitle: 'Spins / Luck Coins',
    spinsDesc: '1 Spin = 9 Luck Coins (270G)',
    gemPriceLabel: 'Harga Seunit Gem',
    gemPriceCustomPlaceholder: 'Harga sendiri per Gem (cth: 520)',
    qtyLabel: 'Kuantiti Target',
    // Step 2
    s2Title: 'Tetapan Full Spin & Gem Permulaan',
    s2Sub: 'Pilih gem permulaan 1st spin dan berapa kali full spin yang anda nak buat.',
    s2Q1Label: '1. 1st spin start dengan berapa gem?',
    s2Q2Label: '2. Nak buat berapa kali full spin?',
    s2CustomSpinPlaceholder: 'Jumlah spin sendiri (cth: 4)',
    s2SpinLabel: (n) => `${n}x Full Spin`,
    s2PreviewText: (base, count, total) =>
      `${formatNumber(base)} Gems × ${count} Full Spin = ${formatNumber(total)} Total Gems Diperlukan`,
    s2SpinNote: 'Anda pilih Spins / Luck Coins di Step 1. Kiraan ini untuk event spin berasaskan Gem — anda boleh terus ke Step 3.',
    // Step 3
    s3Title: 'Modal Gold Permulaan',
    s3Sub: 'Berapa Gold yang anda dah ada sekarang (atau nak mula)?',
    customGoldLabel: 'Atau masukkan jumlah Gold sendiri:',
    rmEquiv: 'Nilai RM (Rate Rasmi):',
    // Step 4
    s4Title: 'Active Funds & Voucher Event Topup',
    s4Sub: 'Pilih fund aktif dan bonus voucher event yang anda dapat.',
    fundCheapTitle: 'Active Fund Cheap',
    fundCheapDesc: '-3,400 Gold kos → dapat +17,000 Gold Vouchers',
    fundExpTitle: 'Active Fund Expensive',
    fundExpDesc: '-34,400 Gold kos → dapat +85,000 Gold Vouchers',
    reloadTitle: 'Reload Event / Reward Voucher (Topup Event)',
    reloadExplain:
      'Bonus Voucher percuma bila anda topup capai target event. Contoh: Bila topup 1k / capai tier event semasa, anda dapat percuma Gold Voucher (cth: 10,000 / 22,500 / 50,000 Vouchers) untuk tolak harga item.',
    reloadCustomLabel: 'Jumlah Voucher Sendiri:',
    // Step 5
    s5Title: 'Resit Ringkas Anda',
    s5Sub: 'Semua kiraan penting dalam bahasa paling senang faham.',
    targetLabel: 'Target',
    totalCashTitle: 'Total Duit Kena Keluar',
    startingModalLabel: 'Modal Awal (Starting Gold)',
    extraTopupLabel: 'Top-Up Tambahan Kena Tambah',
    officialRateLabel: 'Rate Rasmi (@ RM0.0216/G)',
    resellerRateLabel: 'Rate Reseller (@ RM650/50k)',
    saveLabel: 'Jimat',
    totalPayLabel: 'TOTAL DUIT KELUAR (Rasmi)',
    totalPayResellerLabel: 'TOTAL DUIT KELUAR (Jika Reseller)',
    statusTitle: 'Status Item & Baki Gold',
    allCoveredText: (qty, item) => `Semua ${formatNumber(qty)} ${item} dah cukup beli!`,
    trueLeftoverLabel: 'Baki Gold Terlebih',
    leftoverNoteZero: '0 Gold berbaki — semua Gold habis digunakan untuk beli item target.',
    leftoverNoteSurplus: 'Baki Gold sebenar yang terlebih SELEPAS semua item target 100% siap dibeli.',
    voucherDustLabel: 'Baki Gold Voucher',
    voucherDustValue: (val) => `Tinggal ${formatNumber(val)} Gold Voucher`,
    voucherDustNote: 'Baki Gold Voucher yang tak cukup untuk beli 1 item (tak boleh campur dengan Gold sebenar).',
    noExtraNeeded: '0 Gold (Tak perlu top-up tambahan!)',
    eachLabel: 'setiap satu'
  }
};

const MODAL_TIERS = [0, 500, 2500, 5000, 10000, 25000, 50000, 150000];
const RELOAD_PRESETS = [0, 10000, 22500, 50000];
const FIRST_SPIN_PRESETS = [
  { startGems: 2, fullSpinGems: 188 },
  { startGems: 3, fullSpinGems: 239 },
  { startGems: 5, fullSpinGems: 273 },
  { startGems: 6, fullSpinGems: 339 }
];

export default function SetupWizardModal({
  isOpen,
  onClose,
  initialTargetQty,
  initialGemPrice = 550,
  initialUseCheap = true,
  initialUseExp = true,
  initialReloadVoucher = 22500,
  initialUseReload = true,
  initialModalGold = 50000,
  onApplyConfig,
  onCopySummaryDirect,
  lang = 'en'
}) {
  const [wizardLang, setWizardLang] = useState(lang);
  const copy = WIZARD_COPY[wizardLang] || WIZARD_COPY.en;

  const initialQtyNum = Number(initialTargetQty ?? 339);
  const matchedPreset = FIRST_SPIN_PRESETS.find((p) => p.fullSpinGems === initialQtyNum);

  const [activeWizardTab, setActiveWizardTab] = useState('wizard'); // 'wizard' | 'reseller'
  const [step, setStep] = useState(1);
  const [targetType, setTargetType] = useState('gem'); // 'gem' | 'spin'
  const [qty, setQty] = useState(initialTargetQty ?? 339);
  const [gemPrice, setGemPrice] = useState(initialGemPrice || 550);
  const [firstSpinStart, setFirstSpinStart] = useState(matchedPreset ? matchedPreset.startGems : 6);
  const [fullSpinGems, setFullSpinGems] = useState(matchedPreset ? matchedPreset.fullSpinGems : 339);
  const [fullSpinCount, setFullSpinCount] = useState(1);
  const [modalGold, setModalGold] = useState(initialModalGold ?? 50000);
  const [useCheap, setUseCheap] = useState(initialUseCheap);
  const [useExp, setUseExp] = useState(initialUseExp);
  const [reloadAmount, setReloadAmount] = useState(
    initialUseReload ? (initialReloadVoucher ?? 22500) : 0
  );

  if (!isOpen) return null;

  const handleTypeChange = (type) => {
    setTargetType(type);
    setQty(type === 'gem' ? 339 : 440);
  };

  const handleNumericChange = (setter) => (e) => {
    const val = e.target.value;
    if (val === '') {
      setter('');
    } else {
      const parsed = parseInt(val, 10);
      setter(isNaN(parsed) ? '' : Math.max(0, parsed));
    }
  };

  const numericSpinCount = fullSpinCount === '' ? 0 : Math.max(0, parseInt(fullSpinCount, 10) || 0);
  const step2TotalGems = fullSpinGems * numericSpinCount;

  const handleFirstSpinSelect = (preset) => {
    setFirstSpinStart(preset.startGems);
    setFullSpinGems(preset.fullSpinGems);
    if (targetType === 'gem' && numericSpinCount > 0) {
      setQty(preset.fullSpinGems * numericSpinCount);
    }
  };

  const handleSpinCountSelect = (count) => {
    setFullSpinCount(count);
    if (targetType === 'gem') {
      setQty(fullSpinGems * count);
    }
  };

  const handleCustomSpinCountChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setFullSpinCount('');
      return;
    }
    const parsed = parseInt(val, 10);
    const safeCount = isNaN(parsed) ? '' : Math.max(1, parsed);
    setFullSpinCount(safeCount);
    if (targetType === 'gem' && typeof safeCount === 'number') {
      setQty(fullSpinGems * safeCount);
    }
  };

  const numericQty = qty === '' ? 0 : parseInt(qty, 10) || 0;
  const parsedGemPrice = parseInt(gemPrice, 10);
  const safeGemPrice = gemPrice === '' || isNaN(parsedGemPrice) || parsedGemPrice < 1 ? 550 : parsedGemPrice;
  const numericModal = modalGold === '' ? 0 : parseInt(modalGold, 10) || 0;
  const numericReload = reloadAmount === '' ? 0 : parseInt(reloadAmount, 10) || 0;

  const unitPrice = targetType === 'gem' ? safeGemPrice : 270;
  const itemLabel = targetType === 'gem' ? 'Gems' : 'Spins';

  // Strict Calculation Order:
  // 1. Deduct selected Active Fund costs from Starting Modal Gold
  const totalFundCost = (useCheap ? FUND_CHEAP.cost : 0) + (useExp ? FUND_EXPENSIVE.cost : 0);
  const rawAfterFunds = numericModal - totalFundCost;
  const initialGoldAfterFunds = Math.max(0, rawAfterFunds);
  const fundShortfall = rawAfterFunds < 0 ? Math.abs(rawAfterFunds) : 0;

  // 2. Apply total Gold Vouchers to cover as many whole target items as possible
  const totalVouchers =
    (useCheap ? FUND_CHEAP.voucher : 0) +
    (useExp ? FUND_EXPENSIVE.voucher : 0) +
    numericReload;
  const coveredItems = Math.min(numericQty, Math.floor(totalVouchers / unitPrice));
  const dustVoucher = totalVouchers - coveredItems * unitPrice;

  // 3. Remaining items still needed after vouchers
  const remainingItems = numericQty - coveredItems;
  const remainingItemsGold = remainingItems * unitPrice;

  // 4. Use Initial Gold After Funds to buy as many Remaining Items as possible
  // Case A (Not enough Gold): extraGoldNeeded = remainingItemsGold - initialGoldAfterFunds (+ fundShortfall), leftover = 0
  // Case B (Enough or more Gold): extraGoldNeeded = 0 (+ fundShortfall if any, though if enough gold fundShortfall is 0), leftover = initialGoldAfterFunds - remainingItemsGold
  const netItemDeficit = Math.max(0, remainingItemsGold - initialGoldAfterFunds);
  const extraGoldNeeded = fundShortfall + netItemDeficit;
  const trueLeftoverGold = Math.max(0, initialGoldAfterFunds - remainingItemsGold);

  // RM Calculations
  const startingModalRM = numericModal * RM_PER_GOLD;
  const extraOfficialRM = extraGoldNeeded * RM_PER_GOLD;
  const extraResellerRM = extraGoldNeeded * RESELLER_CONFIG.targetRate;
  const resellerSavingsRM = Math.max(0, extraOfficialRM - extraResellerRM);

  const totalOfficialRM = startingModalRM + extraOfficialRM;
  const totalWithResellerExtraRM = startingModalRM + extraResellerRM;

  const targetSummaryText =
    targetType === 'gem'
      ? `${formatNumber(numericQty)} Gems (${unitPrice}G ${copy.eachLabel})`
      : `${formatNumber(numericQty)} Spins (${formatNumber(numericQty * 9)} Luck Coins @ 270G)`;

  const handleCopy = () => {
    const text = `${copy.title} - ${copy.s4Title}
━━━━━━━━━━━━━━━━━━━━
${copy.targetLabel}: ${targetSummaryText}
━━━━━━━━━━━━━━━━━━━━
${copy.startingModalLabel}: ${formatNumber(numericModal)} Gold (${formatRM(startingModalRM)})
${copy.extraTopupLabel}: ${
      extraGoldNeeded > 0
        ? `${formatNumber(extraGoldNeeded)} Gold | ${copy.officialRateLabel}: ${formatRM(extraOfficialRM)} | ${copy.resellerRateLabel}: ${formatRM(extraResellerRM)}`
        : copy.noExtraNeeded
    }
${copy.totalPayLabel}: ${formatRM(totalOfficialRM)}
━━━━━━━━━━━━━━━━━━━━
${copy.allCoveredText(numericQty, itemLabel)}
${copy.trueLeftoverLabel}: ${formatNumber(trueLeftoverGold)} Gold
${copy.voucherDustLabel}: ${copy.voucherDustValue(dustVoucher)}`;

    if (onCopySummaryDirect) {
      onCopySummaryDirect(text);
    }
  };

  const handleStartOver = () => {
    setStep(1);
  };

  const handleDoneClose = () => {
    if (onApplyConfig) {
      onApplyConfig({
        targetType,
        qty: numericQty,
        gemPrice: safeGemPrice,
        useCheap,
        useExp,
        useReload: numericReload > 0,
        reloadAmount: numericReload
      });
    }
    onClose();
  };

  return (
    <div className="wizard-modal-overlay" role="dialog" aria-modal="true">
      <div className="wizard-modal-card">
        {/* Header */}
        <div className="wizard-modal-header">
          <div>
            {activeWizardTab === 'wizard' && (
              <div className="wizard-step-pill mono">{copy.stepOf(step)}</div>
            )}
            <h2 className="wizard-modal-title">{copy.title}</h2>
          </div>
          <div className="wizard-header-actions">
            <button
              type="button"
              className="wizard-lang-toggle mono"
              onClick={() => setWizardLang(wizardLang === 'en' ? 'bm' : 'en')}
              aria-label="Switch language"
            >
              <span className={wizardLang === 'en' ? 'active' : ''}>EN</span>
              <span className="wizard-lang-sep">/</span>
              <span className={wizardLang === 'bm' ? 'active' : ''}>BM</span>
            </button>
            <button
              type="button"
              className="wizard-close-btn"
              onClick={handleDoneClose}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="wizard-tabs">
          <button
            type="button"
            className={`wizard-tab-btn ${activeWizardTab === 'wizard' ? 'active' : ''}`}
            onClick={() => setActiveWizardTab('wizard')}
          >
            Setup Wizard
          </button>
          <button
            type="button"
            className={`wizard-tab-btn ${activeWizardTab === 'reseller' ? 'active' : ''}`}
            onClick={() => setActiveWizardTab('reseller')}
          >
            Reseller Analyse
          </button>
        </div>

        {/* Progress Bar */}
        {activeWizardTab === 'wizard' && (
          <div className="wizard-progress-track">
            <div
              className="wizard-progress-fill"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        )}

        {/* Body */}
        <div className="wizard-modal-body">
          {activeWizardTab === 'reseller' ? (
            <ResellerDealAnalyzer t={translations[wizardLang] || translations.en} />
          ) : (
            <>
          {/* STEP 1: TARGET ITEM */}
          {step === 1 && (
            <div className="wizard-step-content">
              <h3 className="wizard-step-heading">{copy.s1Title}</h3>
              <p className="wizard-step-sub">{copy.s1Sub}</p>

              <div className="wizard-type-grid">
                <button
                  type="button"
                  className={`wizard-choice-card ${targetType === 'gem' ? 'active' : ''}`}
                  onClick={() => handleTypeChange('gem')}
                >
                  <img src={gemImg} alt="Gems" className="wizard-choice-icon" />
                  <div className="wizard-choice-text">
                    <strong>{copy.gemsTitle}</strong>
                    <span>{copy.gemsDesc}</span>
                  </div>
                </button>

                <button
                  type="button"
                  className={`wizard-choice-card ${targetType === 'spin' ? 'active' : ''}`}
                  onClick={() => handleTypeChange('spin')}
                >
                  <img src={luckcoinImg} alt="Spins" className="wizard-choice-icon" />
                  <div className="wizard-choice-text">
                    <strong>{copy.spinsTitle}</strong>
                    <span>{copy.spinsDesc}</span>
                  </div>
                </button>
              </div>

              {targetType === 'gem' && (
                <div className="wizard-field-group">
                  <label className="wizard-field-label">{copy.gemPriceLabel}</label>
                  <div className="wizard-preset-row">
                    {[500, 550, 600].map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={`wizard-preset-btn ${safeGemPrice === p ? 'active' : ''}`}
                        onClick={() => setGemPrice(p)}
                      >
                        {p}G
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min="1"
                    className="wizard-input mono"
                    value={gemPrice}
                    onChange={handleNumericChange(setGemPrice)}
                    placeholder={copy.gemPriceCustomPlaceholder}
                  />
                </div>
              )}

              <div className="wizard-field-group">
                <label className="wizard-field-label">{copy.qtyLabel}</label>
                <div className="wizard-preset-row">
                  {(targetType === 'gem' ? [239, 339, 578] : [220, 440, 880]).map((q) => (
                    <button
                      key={q}
                      type="button"
                      className={`wizard-preset-btn ${numericQty === q ? 'active' : ''}`}
                      onClick={() => setQty(q)}
                    >
                      {formatNumber(q)} {itemLabel}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="0"
                  className="wizard-input mono"
                  value={qty}
                  onChange={handleNumericChange(setQty)}
                />
              </div>
            </div>
          )}

          {/* STEP 2: FULL SPIN & STARTING GEM SETUP */}
          {step === 2 && (
            <div className="wizard-step-content">
              <h3 className="wizard-step-heading">{copy.s2Title}</h3>
              <p className="wizard-step-sub">{copy.s2Sub}</p>

              {targetType === 'spin' && (
                <div className="wizard-spin-note">{copy.s2SpinNote}</div>
              )}

              <div className="wizard-field-group">
                <label className="wizard-field-label">{copy.s2Q1Label}</label>
                <div className="wizard-preset-row">
                  {FIRST_SPIN_PRESETS.map((preset) => (
                    <button
                      key={preset.startGems}
                      type="button"
                      className={`wizard-preset-btn mono ${firstSpinStart === preset.startGems ? 'active' : ''}`}
                      onClick={() => handleFirstSpinSelect(preset)}
                    >
                      {preset.startGems} Gems ({preset.fullSpinGems})
                    </button>
                  ))}
                </div>
              </div>

              <div className="wizard-field-group">
                <label className="wizard-field-label">{copy.s2Q2Label}</label>
                <div className="wizard-preset-row">
                  {[1, 2, 3].map((count) => (
                    <button
                      key={count}
                      type="button"
                      className={`wizard-preset-btn mono ${Number(fullSpinCount) === count ? 'active' : ''}`}
                      onClick={() => handleSpinCountSelect(count)}
                    >
                      {copy.s2SpinLabel(count)}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="1"
                  className="wizard-input mono"
                  value={fullSpinCount}
                  onChange={handleCustomSpinCountChange}
                  placeholder={copy.s2CustomSpinPlaceholder}
                />
              </div>

              <div className="wizard-preview-badge mono">
                {copy.s2PreviewText(fullSpinGems, numericSpinCount, step2TotalGems)}
              </div>
            </div>
          )}

          {/* STEP 3: STARTING MODAL GOLD */}
          {step === 3 && (
            <div className="wizard-step-content">
              <h3 className="wizard-step-heading">{copy.s3Title}</h3>
              <p className="wizard-step-sub">{copy.s3Sub}</p>

              <div className="wizard-tier-grid">
                {MODAL_TIERS.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    className={`wizard-tier-btn ${numericModal === tier ? 'active' : ''}`}
                    onClick={() => setModalGold(tier)}
                  >
                    <span className="mono">{formatNumber(tier)} G</span>
                    <small>{formatRM(tier * RM_PER_GOLD)}</small>
                  </button>
                ))}
              </div>

              <div className="wizard-field-group">
                <label className="wizard-field-label">{copy.customGoldLabel}</label>
                <input
                  type="number"
                  min="0"
                  className="wizard-input mono"
                  value={modalGold}
                  onChange={handleNumericChange(setModalGold)}
                />
                <div className="wizard-rm-preview">
                  {copy.rmEquiv} <strong className="mono">{formatRM(startingModalRM)}</strong>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: ACTIVE FUNDS & RELOAD EVENT VOUCHERS */}
          {step === 4 && (
            <div className="wizard-step-content">
              <h3 className="wizard-step-heading">{copy.s4Title}</h3>
              <p className="wizard-step-sub">{copy.s4Sub}</p>

              <div className="wizard-toggle-list">
                <button
                  type="button"
                  className={`wizard-toggle-card ${useCheap ? 'active' : ''}`}
                  onClick={() => setUseCheap(!useCheap)}
                >
                  <div className="wizard-toggle-info">
                    <strong>{copy.fundCheapTitle}</strong>
                    <span>{copy.fundCheapDesc}</span>
                  </div>
                  <div className={`wizard-switch ${useCheap ? 'on' : ''}`} />
                </button>

                <button
                  type="button"
                  className={`wizard-toggle-card ${useExp ? 'active' : ''}`}
                  onClick={() => setUseExp(!useExp)}
                >
                  <div className="wizard-toggle-info">
                    <strong>{copy.fundExpTitle}</strong>
                    <span>{copy.fundExpDesc}</span>
                  </div>
                  <div className={`wizard-switch ${useExp ? 'on' : ''}`} />
                </button>
              </div>

              <div className="wizard-reload-box">
                <div className="wizard-reload-header">
                  <strong>{copy.reloadTitle}</strong>
                </div>
                <p className="wizard-reload-explain">{copy.reloadExplain}</p>

                <div className="wizard-preset-row">
                  {RELOAD_PRESETS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`wizard-preset-btn ${numericReload === val ? 'active' : ''}`}
                      onClick={() => setReloadAmount(val)}
                    >
                      {formatNumber(val)}
                    </button>
                  ))}
                </div>

                <label className="wizard-field-label" style={{ marginTop: '10px' }}>
                  {copy.reloadCustomLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  className="wizard-input mono"
                  value={reloadAmount}
                  onChange={handleNumericChange(setReloadAmount)}
                />
              </div>
            </div>
          )}

          {/* STEP 5: KELDAI-FRIENDLY SUMMARY */}
          {step === 5 && (
            <div className="wizard-step-content">
              <h3 className="wizard-step-heading">{copy.s5Title}</h3>
              <p className="wizard-step-sub">{copy.s5Sub}</p>

              <div className="wizard-receipt-card">
                <div className="receipt-row receipt-target">
                  <span>{copy.targetLabel}</span>
                  <strong>{targetSummaryText}</strong>
                </div>

                <div className="receipt-section">
                  <div className="receipt-section-title">{copy.totalCashTitle}</div>
                  <div className="receipt-row">
                    <span>{copy.startingModalLabel}</span>
                    <span className="mono">
                      {formatNumber(numericModal)} G ({formatRM(startingModalRM)})
                    </span>
                  </div>
                  <div className="receipt-row">
                    <span>{copy.extraTopupLabel}</span>
                    <span className="mono">
                      {extraGoldNeeded > 0 ? `${formatNumber(extraGoldNeeded)} G` : copy.noExtraNeeded}
                    </span>
                  </div>

                  {extraGoldNeeded > 0 && (
                    <div className="receipt-rate-compare">
                      <div className="receipt-row">
                        <span>{copy.officialRateLabel}</span>
                        <span className="mono">{formatRM(extraOfficialRM)}</span>
                      </div>
                      <div className="receipt-row reseller-highlight">
                        <span>{copy.resellerRateLabel}</span>
                        <span className="mono">
                          {formatRM(extraResellerRM)} ({copy.saveLabel} {formatRM(resellerSavingsRM)})
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="receipt-total-box">
                    <div className="receipt-total-label">{copy.totalPayLabel}</div>
                    <div className="receipt-total-amount mono">{formatRM(totalOfficialRM)}</div>
                    {extraGoldNeeded > 0 && (
                      <div className="receipt-total-sub mono">
                        {copy.totalPayResellerLabel}: {formatRM(totalWithResellerExtraRM)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="receipt-section">
                  <div className="receipt-section-title">{copy.statusTitle}</div>
                  <div className="receipt-status-banner">
                    ✅ {copy.allCoveredText(numericQty, itemLabel)}
                  </div>
                  <div className="receipt-row">
                    <span>{copy.trueLeftoverLabel}</span>
                    <strong className="mono">{formatNumber(trueLeftoverGold)} Gold</strong>
                  </div>
                  <p className="receipt-note">
                    {trueLeftoverGold === 0 ? copy.leftoverNoteZero : copy.leftoverNoteSurplus}
                  </p>

                  {dustVoucher > 0 && (
                    <>
                      <div className="receipt-row" style={{ marginTop: '8px' }}>
                        <span>{copy.voucherDustLabel}</span>
                        <strong className="mono">{copy.voucherDustValue(dustVoucher)}</strong>
                      </div>
                      <p className="receipt-note">{copy.voucherDustNote}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="wizard-modal-footer">
          {activeWizardTab === 'reseller' ? (
            <button
              type="button"
              className="wizard-btn-primary"
              onClick={handleDoneClose}
            >
              Close
            </button>
          ) : (
            <>
              {step > 1 && step < 5 && (
                <button
                  type="button"
                  className="wizard-btn-secondary"
                  onClick={() => setStep(step === 3 && targetType === 'spin' ? 1 : step - 1)}
                >
                  {copy.back}
                </button>
              )}
              {step === 5 && (
                <>
                  <button
                    type="button"
                    className="wizard-btn-secondary"
                    onClick={handleStartOver}
                  >
                    {copy.startOver}
                  </button>
                  <button
                    type="button"
                    className="wizard-btn-primary"
                    onClick={handleCopy}
                  >
                    {copy.copySummary}
                  </button>
                </>
              )}
              {step < 5 && (
                <button
                  type="button"
                  className="wizard-btn-primary"
                  onClick={() => setStep(step === 1 && targetType === 'spin' ? 3 : step + 1)}
                >
                  {step === 4 ? copy.seeSummary : copy.next}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
