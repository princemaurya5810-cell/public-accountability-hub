import type { CompiledMinistry, LangCode, StateRecord } from '../types/data';
import { formatIndianNumber, formatPct, formatScore } from './dataStore';
import { getMinistryDisplayName } from '../i18n/ministries_hi';
import { getStateDisplayName, GRAI_DIMENSIONS } from '../i18n/glossary';

/**
 * Loads our exact upgraded /favicon.svg (white '&' monogram inside amber-gold gradient circular ring)
 * onto an Image so every downloaded PNG carries our crisp official brand medallion watermark.
 */
function loadBrandLogoImage(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/favicon.svg';
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2
): number {
  const words = text.split(' ');
  let line = '';
  let linesDrawn = 0;

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      linesDrawn += 1;
      if (linesDrawn >= maxLines) {
        ctx.fillText(`${line}…`, x, y);
        return y + lineHeight;
      }
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

function triggerDownload(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function drawFooterWatermark(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  width: number,
  height: number,
  sourceLine: string
) {
  const footerY = height - 76;
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, footerY);
  ctx.lineTo(width - 56, footerY);
  ctx.stroke();

  if (logoImg) {
    ctx.drawImage(logoImg, 56, footerY + 14, 42, 42);
  }

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Public Accountability Hub', 112, footerY + 33);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '400 13px "IBM Plex Mono", monospace';
  ctx.fillText(sourceLine, 112, footerY + 54);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#71717A';
  ctx.font = '400 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('public-accountability-hub.netlify.app · Independent Public Data Platform', width - 56, footerY + 42);
  ctx.textAlign = 'left';
}

export async function exportMinistryScorecardPng(
  ministry: CompiledMinistry,
  periodLabel: string,
  lang: LangCode
): Promise<void> {
  const W = 1200;
  const H = 675;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const logoImg = await loadBrandLogoImage();

  // Matte-black editorial canvas
  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, W, H);

  // Subtle top amber accent rule
  const grad = ctx.createLinearGradient(56, 0, W - 56, 0);
  grad.addColorStop(0, '#F59E0B');
  grad.addColorStop(1, '#D97706');
  ctx.fillStyle = grad;
  ctx.fillRect(56, 40, 140, 3);

  // Header metadata
  ctx.fillStyle = '#F59E0B';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText(
    `DARPG CPGRAMS MONTHLY REPORT NO. 51 · ${periodLabel.toUpperCase()} · GROUP ${ministry.group}`,
    56,
    72
  );

  // Ministry Title
  ctx.fillStyle = '#FAFAFA';
  ctx.font = '600 34px "Fraunces", Georgia, serif';
  const titleText = getMinistryDisplayName(ministry.slug, ministry.name, lang);
  wrapText(ctx, titleText, 56, 120, 760, 42, 2);

  // Right Hero Score Card
  drawRoundedRect(ctx, 845, 52, 299, 152, 12);
  ctx.fillStyle = '#141417';
  ctx.fill();
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '500 13px "IBM Plex Mono", monospace';
  ctx.fillText('OFFICIAL GRAI SCORE (0–1)', 872, 86);

  ctx.fillStyle = '#F59E0B';
  ctx.font = '700 54px "IBM Plex Mono", monospace';
  ctx.fillText(formatScore(ministry.graiScore, 3), 872, 148);

  ctx.fillStyle = '#E4E4E7';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Group ${ministry.group} Rank #${ministry.graiRank}`, 872, 182);

  // 4 Key Metrics Strip
  const kpis = [
    { label: 'JULY RECEIPTS', val: formatIndianNumber(ministry.raw.receipts) },
    { label: 'AVG. DISPOSAL TIME', val: `${ministry.indicators.avgDisposalDays} days` },
    { label: 'ATR WITHIN 21 DAYS', val: formatPct(ministry.indicators.atrWithin21dPct) },
    {
      label: 'CUMULATIVE PENDING',
      val: ministry.annexure.cumPending !== null ? formatIndianNumber(ministry.annexure.cumPending) : '< 1,000',
    },
  ];

  kpis.forEach((k, idx) => {
    const x = 56 + idx * 276;
    drawRoundedRect(ctx, x, 232, 260, 102, 10);
    ctx.fillStyle = '#141417';
    ctx.fill();
    ctx.strokeStyle = '#27272A';
    ctx.stroke();

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 12px "IBM Plex Mono", monospace';
    ctx.fillText(k.label, x + 20, 264);

    ctx.fillStyle = '#FAFAFA';
    ctx.font = '700 28px "IBM Plex Mono", monospace';
    ctx.fillText(k.val, x + 20, 308);
  });

  // 4 GRAI Dimensions Progress Section
  drawRoundedRect(ctx, 56, 358, 1088, 212, 12);
  ctx.fillStyle = '#141417';
  ctx.fill();
  ctx.strokeStyle = '#27272A';
  ctx.stroke();

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('FOUR WEIGHTED GRAI DIMENSIONS (JULY 2026)', 84, 392);

  GRAI_DIMENSIONS.forEach((dim, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 84 + col * 528;
    const y = 426 + row * 68;
    const val = ministry.dimensions[dim.key];
    const pct = Math.max(0, Math.min(100, val * 100));

    ctx.fillStyle = '#E4E4E7';
    ctx.font = '500 14px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`${dim.enShort}`, x, y);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F59E0B';
    ctx.font = '600 15px "IBM Plex Mono", monospace';
    ctx.fillText(val.toFixed(3), x + 480, y);
    ctx.textAlign = 'left';

    drawRoundedRect(ctx, x, y + 12, 480, 12, 6);
    ctx.fillStyle = '#27272A';
    ctx.fill();

    drawRoundedRect(ctx, x, y + 12, Math.max(8, (480 * pct) / 100), 12, 6);
    ctx.fillStyle = val >= 0.7 ? '#34D399' : val >= 0.5 ? '#F59E0B' : '#FB7185';
    ctx.fill();
  });

  drawFooterWatermark(
    ctx,
    logoImg,
    W,
    H,
    `Source: DARPG CPGRAMS Monthly Report No. 51 (${periodLabel}) · darpg.gov.in`
  );

  triggerDownload(canvas, `pah-${ministry.slug}-${periodLabel.toLowerCase().replace(/\s+/g, '-')}.png`);
}

export async function exportStateScorecardPng(
  stateRec: StateRecord,
  lang: LangCode
): Promise<void> {
  const W = 1200;
  const H = 675;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const logoImg = await loadBrandLogoImage();

  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, W, H);

  const grad = ctx.createLinearGradient(56, 0, 220, 0);
  grad.addColorStop(0, '#F59E0B');
  grad.addColorStop(1, '#D97706');
  ctx.fillStyle = grad;
  ctx.fillRect(56, 40, 140, 3);

  ctx.fillStyle = '#F59E0B';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText(`STATE & UT CPGRAMS SCORECARD · ${stateRec.type.toUpperCase()} · JULY 2026`, 56, 72);

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '600 40px "Fraunces", Georgia, serif';
  ctx.fillText(getStateDisplayName(stateRec.slug, stateRec.name, lang), 56, 128);

  // Featured Live Verified Metric: July 2026 New Users
  drawRoundedRect(ctx, 56, 168, 1088, 152, 12);
  ctx.fillStyle = '#141417';
  ctx.fill();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#F59E0B';
  ctx.font = '600 13px "IBM Plex Mono", monospace';
  ctx.fillText('VERIFIED LIVE DATA · DARPG REPORT NO. 51 (JULY 2026)', 84, 204);

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '700 56px "IBM Plex Mono", monospace';
  ctx.fillText(
    stateRec.newUsersJuly2026 !== null && stateRec.newUsersJuly2026 !== undefined
      ? formatIndianNumber(stateRec.newUsersJuly2026)
      : 'Sync Pending',
    84,
    274
  );

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('New CPGRAMS Citizen Registrations in July 2026 (out of 1,07,186 nationwide)', 84, 304);

  // Grievance Disposal Split Cards (Honest Sync Pending when null)
  const cards = [
    {
      label: 'GRIEVANCES RECEIVED',
      val: stateRec.received !== null ? formatIndianNumber(stateRec.received) : 'Sync Pending',
    },
    {
      label: 'GRIEVANCES DISPOSED',
      val: stateRec.disposed !== null ? formatIndianNumber(stateRec.disposed) : 'Sync Pending',
    },
    {
      label: 'GRIEVANCES PENDING',
      val: stateRec.pending !== null ? formatIndianNumber(stateRec.pending) : 'Sync Pending',
    },
    {
      label: 'DISPOSAL RATE',
      val: stateRec.disposalRate !== null ? `${stateRec.disposalRate.toFixed(1)}%` : 'Sync Pending',
    },
  ];

  cards.forEach((c, idx) => {
    const x = 56 + idx * 276;
    drawRoundedRect(ctx, x, 352, 260, 122, 10);
    ctx.fillStyle = '#141417';
    ctx.fill();
    ctx.strokeStyle = '#27272A';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 12px "IBM Plex Mono", monospace';
    ctx.fillText(c.label, x + 20, 386);

    ctx.fillStyle = c.val === 'Sync Pending' ? '#71717A' : '#FAFAFA';
    ctx.font = c.val === 'Sync Pending' ? '600 22px "Plus Jakarta Sans", sans-serif' : '700 30px "IBM Plex Mono", monospace';
    ctx.fillText(c.val, x + 20, 438);
  });

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '400 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Zero Fabricated Data Guarantee: State-level grievance disposal splits populate automatically when verified DARPG State reports are synced.',
    56,
    522
  );

  drawFooterWatermark(
    ctx,
    logoImg,
    W,
    H,
    'Source: DARPG CPGRAMS Monthly Report No. 51 (July 2026) · darpg.gov.in'
  );

  triggerDownload(canvas, `pah-state-${stateRec.slug}-2026-07.png`);
}
