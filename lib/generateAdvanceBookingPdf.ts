import { jsPDF } from "jspdf";

/* ============================================================
   TYPES
============================================================ */

export type AdvanceBookingPdfVehicle = {
  vehicleType?: string;
  variant?: string;
  quantity?: number | string;
  ratePerVehicle?: number | string;
  total?: number | string;
};

export type AdvanceBookingSignatory = {
  signatoryName?: string;
  designation?: string;
  signatureImageUrl?: string;
  sealImageUrl?: string;
  showDigitalSeal?: boolean;
};

export type AdvanceBookingPdfData = {
  bookingNumber?: string;
  bookingType?: string;

  bookingDate?: string;
  journeyDate?: string;
  pickupTime?: string;

  customerName?: string;
  customerMobile?: string;

  pickupLocation?: string;
  dropLocation?: string;

  vehicles?: AdvanceBookingPdfVehicle[];

  totalVehicles?: number | string;
  totalAmount?: number | string;
  advanceAmount?: number | string;
  balanceAmount?: number | string;

  status?: string;
  remarks?: string;

  signatory?: AdvanceBookingSignatory;
};

/* ============================================================
   CONSTANTS & BRANDING
============================================================ */

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 14;
const CONTENT_W = PAGE_W - MARGIN * 2;

const SERVICE_CITIES = [
  "Raipur",
  "Korba",
  "Bilaspur",
  "Raigarh",
  "Jharsuguda",
  "Ambikapur",
  "Ranchi",
  "Patna",
  "Varanasi",
  "Rourkela",
] as const;

const COMPANY = {
  name: "KHATU RIDES TRAVELS CO.",
  phone: "+91 98936 94232  |  +91 92441 37353",
  website: "www.khaturidescg.in",
  logoCandidates: ["/new_logo.png", "/nav_logo.png"],
  watermarkCandidates: ["/new_logo_icon.png", "/new_logo.png", "/nav_logo.png"],
};

const COLORS = {
  navy: [5, 27, 58] as [number, number, number],
  indigo: [79, 70, 229] as [number, number, number],
  teal: [13, 148, 136] as [number, number, number],
  amber: [245, 158, 11] as [number, number, number],
  orange: [249, 115, 22] as [number, number, number],
  textDark: [15, 23, 42] as [number, number, number],
  textMuted: [100, 116, 139] as [number, number, number],
  bgLight: [248, 250, 252] as [number, number, number],
  bgStripe: [244, 247, 251] as [number, number, number],
  bgOrangeTint: [255, 247, 237] as [number, number, number],
  border: [226, 232, 240] as [number, number, number],
  borderStrong: [203, 213, 225] as [number, number, number],
  greenText: [21, 128, 61] as [number, number, number],
  greenBg: [220, 252, 231] as [number, number, number],
  amberText: [180, 83, 9] as [number, number, number],
  amberBg: [254, 243, 199] as [number, number, number],
  redText: [185, 28, 28] as [number, number, number],
  redBg: [254, 226, 226] as [number, number, number],
  blueText: [7, 67, 150] as [number, number, number],
  blueBg: [237, 245, 255] as [number, number, number],
};

/* ============================================================
   HELPERS
============================================================ */

function num(value: number | string | undefined): number {
  const n = Number(
    String(value ?? "")
      .replace(/,/g, "")
      .trim()
  );
  return Number.isFinite(n) ? n : 0;
}

function clean(value: unknown, fallback = "-"): string {
  if (value === undefined || value === null) return fallback;
  const text = String(value)
    .replace(/₹/g, "Rs. ")
    .replace(/×/g, "x")
    .replace(/[–—]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[^\x20-\x7E\r\n]/g, " ")
    .replace(/[ \t]+/g, " ")
    .trim();
  return text || fallback;
}

function money(value: number | string | undefined): string {
  return `Rs. ${Math.round(num(value)).toLocaleString("en-IN")}`;
}

function dateText(value?: string): string {
  if (!value) return "-";
  const isoMatch = /^\d{4}-\d{2}-\d{2}$/.test(value.trim());
  const date = new Date(isoMatch ? `${value.trim()}T00:00:00` : value);
  if (Number.isNaN(date.getTime())) return clean(value);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function addWrappedText(
  doc: jsPDF,
  value: string,
  x: number,
  y: number,
  width: number,
  lineHeight = 4.2
) {
  const lines = doc.splitTextToSize(clean(value, ""), width) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function statusPillColors(status: string, balanceAmount: number) {
  const upper = status.toUpperCase();
  if (upper === "PAID" || balanceAmount <= 0) {
    return { bg: COLORS.greenBg, text: COLORS.greenText };
  }
  if (upper === "CONFIRMED") {
    return { bg: COLORS.greenBg, text: COLORS.greenText };
  }
  if (upper === "PARTIALLY PAID") {
    return { bg: COLORS.amberBg, text: COLORS.amberText };
  }
  if (upper === "CANCELLED") {
    return { bg: COLORS.redBg, text: COLORS.redText };
  }
  return { bg: COLORS.blueBg, text: COLORS.blueText };
}

/* ============================================================
   IMAGE LOADERS
============================================================ */

async function loadImageAsset(
  url?: string
): Promise<{ dataUrl: string; aspect: number } | null> {
  if (!url) return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) return resolve(null);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL("image/png"),
          aspect: w / h,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function loadFirstAvailable(candidates: readonly string[]) {
  for (const path of candidates) {
    const asset = await loadImageAsset(path);
    if (asset) return asset;
  }
  return null;
}

/* ============================================================
   SHARED VISUAL BLOCKS (MATCHING FINAL TAX INVOICE)
============================================================ */

function drawTopMulticolorBar(doc: jsPDF) {
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, PAGE_W * 0.52, 3.5, "F");
  doc.setFillColor(...COLORS.teal);
  doc.rect(PAGE_W * 0.52, 0, PAGE_W * 0.16, 3.5, "F");
  doc.setFillColor(...COLORS.amber);
  doc.rect(PAGE_W * 0.68, 0, PAGE_W * 0.12, 3.5, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(PAGE_W * 0.8, 0, PAGE_W * 0.2, 3.5, "F");
}

function drawCenterWatermark(
  doc: jsPDF,
  watermark: { dataUrl: string; aspect: number } | null
) {
  if (!watermark) return;

  const GStateCtor = (
    doc as unknown as {
      GState?: new (opts: {
        opacity: number;
        "stroke-opacity"?: number;
      }) => unknown;
    }
  ).GState;
  const setGStateFn = (
    doc as unknown as { setGState?: (gState: unknown) => void }
  ).setGState;

  doc.saveGraphicsState();
  if (GStateCtor && setGStateFn) {
    setGStateFn.call(
      doc,
      new GStateCtor({ opacity: 0.065, "stroke-opacity": 0.065 })
    );
  }

  const maxSize = 86;
  let w = maxSize;
  let h = maxSize;
  if (watermark.aspect >= 1) {
    h = maxSize / watermark.aspect;
  } else {
    w = maxSize * watermark.aspect;
  }

  const x = (PAGE_W - w) / 2;
  const y = (PAGE_H - h) / 2 - 4;
  doc.addImage(watermark.dataUrl, "PNG", x, y, w, h);
  doc.restoreGraphicsState();
}

function drawPremiumFooter(
  doc: jsPDF,
  pageNumber: number,
  totalPages: number
) {
  const footerH = 24;
  const topY = PAGE_H - footerH;

  const segments: Array<{ color: [number, number, number]; ratio: number }> = [
    { color: COLORS.navy, ratio: 0.24 },
    { color: COLORS.indigo, ratio: 0.16 },
    { color: COLORS.teal, ratio: 0.18 },
    { color: COLORS.amber, ratio: 0.18 },
    { color: COLORS.orange, ratio: 0.24 },
  ];

  let cursorX = 0;
  segments.forEach((seg) => {
    const segW = PAGE_W * seg.ratio;
    doc.setFillColor(...seg.color);
    doc.rect(cursorX, topY, segW + 0.3, 2.2, "F");
    cursorX += segW;
  });

  doc.setFillColor(...COLORS.navy);
  doc.rect(0, topY + 2.2, PAGE_W, footerH - 2.2, "F");

  doc.setFillColor(...COLORS.teal);
  doc.rect(0, topY + 2.2, 4.5, footerH - 2.2, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(PAGE_W - 4.5, topY + 2.2, 4.5, footerH - 2.2, "F");

  const centerX = PAGE_W / 2;
  const line1Y = PAGE_H - 13.8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(255, 255, 255);
  doc.text("Thank you for travelling with ", centerX - 18, line1Y, {
    align: "right",
  });
  doc.setTextColor(...COLORS.amber);
  doc.text("Khatu Rides", centerX - 18, line1Y, { align: "left" });
  doc.setTextColor(255, 255, 255);
  doc.text("!", centerX + 12.5, line1Y, { align: "left" });

  const dotY = PAGE_H - 9.8;
  const dotColors = [
    COLORS.orange,
    COLORS.amber,
    COLORS.teal,
    COLORS.indigo,
  ];
  dotColors.forEach((col, i) => {
    doc.setFillColor(...col);
    doc.circle(centerX - 9 + i * 6, dotY, 1.05, "F");
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.1);
  doc.setTextColor(226, 232, 240);
  doc.text(
    `${COMPANY.website}   •   ${COMPANY.phone}   •   Page ${pageNumber} of ${totalPages}`,
    centerX,
    PAGE_H - 4.8,
    { align: "center" }
  );
}

async function drawAuthorisedSignatory(
  doc: jsPDF,
  signatory: AdvanceBookingSignatory | undefined,
  x: number,
  y: number,
  width: number
) {
  const name = signatory?.signatoryName?.trim() || "Authorised Signatory";
  const designation =
    signatory?.designation?.trim() || `For ${COMPANY.name}`;
  const showDigitalSeal = signatory?.showDigitalSeal ?? true;

  const [sigImg, sealImg] = await Promise.all([
    loadImageAsset(signatory?.signatureImageUrl),
    loadImageAsset(signatory?.sealImageUrl),
  ]);

  const boxH = 34;
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.borderStrong);
  doc.setLineWidth(0.35);
  doc.roundedRect(x, y, width, boxH, 2.5, 2.5, "FD");

  doc.setFillColor(...COLORS.navy);
  doc.rect(x + 2, y, width * 0.55, 1.2, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(x + 2 + width * 0.55, y, width * 0.45 - 4, 1.2, "F");

  const sealCenterX = x + 17;
  const sealCenterY = y + 16.5;

  if (sealImg) {
    const size = 22;
    doc.addImage(
      sealImg.dataUrl,
      "PNG",
      sealCenterX - size / 2,
      sealCenterY - size / 2,
      size,
      size
    );
  } else if (showDigitalSeal) {
    doc.saveGraphicsState();
    doc.setDrawColor(...COLORS.navy);
    doc.setLineWidth(0.8);
    doc.circle(sealCenterX, sealCenterY, 9.5, "S");
    doc.setDrawColor(...COLORS.orange);
    doc.setLineWidth(0.45);
    doc.circle(sealCenterX, sealCenterY, 7.6, "S");

    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(5.1);
    doc.text("KHATU RIDES", sealCenterX, sealCenterY - 1.5, {
      align: "center",
    });
    doc.setTextColor(...COLORS.orange);
    doc.setFontSize(4.7);
    doc.text("VERIFIED SEAL", sealCenterX, sealCenterY + 2.4, {
      align: "center",
    });
    doc.restoreGraphicsState();
  }

  const sigAreaX = x + 31;
  const sigAreaW = width - 35;

  if (sigImg) {
    const maxW = Math.min(sigAreaW, 38);
    const maxH = 12;
    let drawW = maxW;
    let drawH = maxW / sigImg.aspect;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = maxH * sigImg.aspect;
    }
    doc.addImage(
      sigImg.dataUrl,
      "PNG",
      sigAreaX + (sigAreaW - drawW) / 2,
      y + 4.2,
      drawW,
      drawH
    );
  } else {
    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("times", "italic");
    doc.setFontSize(9.5);
    doc.text("e-Signed", sigAreaX + sigAreaW / 2, y + 12.5, {
      align: "center",
    });
  }

  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.5);
  doc.line(sigAreaX, y + 19.5, sigAreaX + sigAreaW, y + 19.5);

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.text(name, sigAreaX + sigAreaW / 2, y + 24.5, { align: "center" });

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text(designation, sigAreaX + sigAreaW / 2, y + 29.5, {
    align: "center",
  });
}

/* ============================================================
   GENERATOR
============================================================ */

export async function generateAdvanceBookingPdf(
  booking: AdvanceBookingPdfData
): Promise<Blob> {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const bookingNo = clean(booking.bookingNumber, "Booking");
  const bookingType = clean(booking.bookingType, "Advance Booking");
  const customerName = clean(booking.customerName, "Customer");
  const customerMobile = clean(booking.customerMobile, "-");
  const bookingDate = dateText(booking.bookingDate);
  const journeyDate = dateText(booking.journeyDate);
  const pickupTime = clean(booking.pickupTime, "As discussed");
  const pickup = clean(booking.pickupLocation, "-");
  const destination = clean(booking.dropLocation, "-");
  const status = clean(booking.status, "Pending");
  const remarks = clean(booking.remarks, "");

  doc.setProperties({
    title: `Khatu Rides Advance Booking - ${bookingNo}`,
    subject: "Advance Booking Confirmation",
    author: COMPANY.name,
    creator: COMPANY.name,
  });

  const vehicles = Array.isArray(booking.vehicles) ? booking.vehicles : [];

  const calculatedVehicles = vehicles.reduce(
    (sum, vehicle) => sum + num(vehicle.quantity),
    0
  );

  const calculatedTotal = vehicles.reduce(
    (sum, vehicle) => sum + num(vehicle.quantity) * num(vehicle.ratePerVehicle),
    0
  );

  const totalAmount = num(booking.totalAmount) || calculatedTotal;
  const totalVehicles = num(booking.totalVehicles) || calculatedVehicles;
  const advanceAmount = Math.max(0, num(booking.advanceAmount));
  const balanceAmount = Math.max(0, totalAmount - advanceAmount);

  const [logo, watermarkIcon] = await Promise.all([
    loadFirstAvailable(COMPANY.logoCandidates),
    loadFirstAvailable(COMPANY.watermarkCandidates),
  ]);

  const startNewPage = () => {
    doc.addPage();
    drawCenterWatermark(doc, watermarkIcon);
    drawTopMulticolorBar(doc);
  };

  /* ----------------------------------------
     1. TOP MULTICOLOR BAR + WATERMARK
  ---------------------------------------- */
  drawCenterWatermark(doc, watermarkIcon);
  drawTopMulticolorBar(doc);

  /* ----------------------------------------
     2. HEADER (White BG matching Tax Invoice)
  ---------------------------------------- */
  if (logo) {
    const logoH = 18;
    const logoW = Math.min(logoH * logo.aspect, 75);
    doc.addImage(logo.dataUrl, "PNG", MARGIN, 10, logoW, logoH);
  } else {
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(COMPANY.name, MARGIN, 20);
  }

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text(`Online Booking: ${COMPANY.website}`, MARGIN, 32);
  doc.text(`24x7 Support: ${COMPANY.phone}`, MARGIN, 36.5);

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.text("ADVANCE BOOKING", PAGE_W - MARGIN, 17, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.orange);
  doc.text(`#${bookingNo}`, PAGE_W - MARGIN, 23, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.textMuted);
  doc.text(`Booking Date: ${bookingDate}`, PAGE_W - MARGIN, 28.5, {
    align: "right",
  });

  const sc = statusPillColors(status, balanceAmount);
  doc.setFillColor(...sc.bg);
  doc.roundedRect(PAGE_W - MARGIN - 30, 31.5, 30, 6, 1.5, 1.5, "F");
  doc.setTextColor(...sc.text);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.text(status.toUpperCase(), PAGE_W - MARGIN - 15, 35.5, {
    align: "center",
  });

  // Digital Presence & Active Cities Strip
  let y = 41.5;
  const networkText = `DIGITAL PRESENCE & ACTIVE CITIES:  ${SERVICE_CITIES.join("  •  ")}`;
  const networkLines = doc.splitTextToSize(
    networkText,
    CONTENT_W - 10
  ) as string[];
  const stripH = Math.max(8.5, 4.5 + networkLines.length * 3.6);

  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(MARGIN, y, CONTENT_W, stripH, 1.8, 1.8, "FD");
  doc.setFillColor(...COLORS.orange);
  doc.rect(MARGIN, y, 1.6, stripH, "F");

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.1);
  doc.text(networkLines, MARGIN + 5, y + 5.2);

  y += stripH + 5;

  /* ----------------------------------------
     3. CUSTOMER & JOURNEY CARDS
  ---------------------------------------- */
  const cardGap = 6;
  const cardW = (CONTENT_W - cardGap) / 2;
  const cardY = y;

  const pickupLines = doc.splitTextToSize(pickup, cardW - 24) as string[];
  const dropLines = doc.splitTextToSize(destination, cardW - 24) as string[];
  const cardH = Math.max(
    36,
    22 + (pickupLines.length + dropLines.length) * 4.2
  );

  // Left Card
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(MARGIN, cardY, cardW, cardH, 2.5, 2.5, "FD");
  doc.setFillColor(...COLORS.navy);
  doc.rect(MARGIN, cardY + 3, 1.2, 8, "F");

  doc.setTextColor(...COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("BILLED TO (CUSTOMER)", MARGIN + 5, cardY + 8);

  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text(customerName, MARGIN + 5, cardY + 15);

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(`Mobile:  +91 ${customerMobile}`, MARGIN + 5, cardY + 21.5);
  doc.text(`Booking Type:  ${bookingType}`, MARGIN + 5, cardY + 27);
  doc.text(`Journey Date:  ${journeyDate}`, MARGIN + 5, cardY + 32.5);

  // Right Card
  const rightX = MARGIN + cardW + cardGap;
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(rightX, cardY, cardW, cardH, 2.5, 2.5, "FD");
  doc.setFillColor(...COLORS.orange);
  doc.rect(rightX, cardY + 3, 1.2, 8, "F");

  doc.setTextColor(...COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("JOURNEY DETAILS", rightX + 5, cardY + 8);

  let jy = cardY + 15;
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Pickup:", rightX + 5, jy);
  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "normal");
  jy = addWrappedText(doc, pickup, rightX + 20, jy, cardW - 24, 4.2);

  jy += 1.5;
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.text("Drop:", rightX + 5, jy);
  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "normal");
  jy = addWrappedText(doc, destination, rightX + 20, jy, cardW - 24, 4.2);

  jy += 2;
  doc.setTextColor(...COLORS.textMuted);
  doc.text(`Pickup Time:  ${pickupTime}`, rightX + 5, jy);

  y = cardY + cardH + 7.5;

  /* ----------------------------------------
     4. VEHICLE / SERVICE TABLE
  ---------------------------------------- */
  const colQtyX = MARGIN + CONTENT_W * 0.65;
  const colRateX = MARGIN + CONTENT_W * 0.8;
  const colAmtX = PAGE_W - MARGIN - 5;
  const descMaxW = colQtyX - (MARGIN + 18);

  const drawVehicleHeader = (topY: number) => {
    doc.setFillColor(...COLORS.navy);
    doc.roundedRect(MARGIN, topY, CONTENT_W, 10, 2.2, 2.2, "F");
    doc.setFillColor(...COLORS.orange);
    doc.rect(MARGIN + 2, topY + 9.2, CONTENT_W - 4, 0.8, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text("VEHICLE / SERVICE DESCRIPTION", MARGIN + 5, topY + 6.4);
    doc.text("QTY", colQtyX, topY + 6.4, { align: "center" });
    doc.text("RATE", colRateX, topY + 6.4, { align: "right" });
    doc.text("AMOUNT", colAmtX, topY + 6.4, { align: "right" });
    return topY + 10;
  };

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("VEHICLE RESERVATION", MARGIN, y);
  doc.setTextColor(...COLORS.orange);
  doc.setFontSize(8);
  doc.text(
    `${totalVehicles} vehicle${totalVehicles === 1 ? "" : "s"}`,
    PAGE_W - MARGIN,
    y,
    { align: "right" }
  );
  y += 3.5;

  y = drawVehicleHeader(y);

  const maxRowsFirstPage = 9;
  const firstPageVehicles = vehicles.slice(0, maxRowsFirstPage);
  const remainingVehicles = vehicles.slice(maxRowsFirstPage);

  if (firstPageVehicles.length > 0) {
    firstPageVehicles.forEach((vehicle, index) => {
      const quantity = num(vehicle.quantity);
      const rate = num(vehicle.ratePerVehicle);
      const lineTotal = num(vehicle.total) || quantity * rate;
      const vehicleName = clean(vehicle.vehicleType, "Vehicle");
      const variant = clean(vehicle.variant, "");

      const titleLines = doc.splitTextToSize(
        vehicleName,
        descMaxW
      ) as string[];
      const hasVariant = Boolean(variant && variant !== "-");
      const rowH = Math.max(
        11.5,
        6.5 + titleLines.length * 4.2 + (hasVariant ? 3.8 : 0)
      );

      if (index % 2 === 1) {
        doc.setFillColor(...COLORS.bgStripe);
        doc.rect(MARGIN, y, CONTENT_W, rowH, "F");
      }

      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(MARGIN, y + rowH, PAGE_W - MARGIN, y + rowH);

      doc.setFillColor(...COLORS.bgOrangeTint);
      doc.roundedRect(MARGIN + 4, y + 3.1, 5.2, 5.2, 1, 1, "F");
      doc.setTextColor(...COLORS.orange);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.8);
      doc.text(String(index + 1), MARGIN + 6.6, y + 6.6, { align: "center" });

      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.6);
      doc.text(titleLines, MARGIN + 11.5, y + 6.6);

      if (hasVariant) {
        doc.setTextColor(...COLORS.textMuted);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.4);
        doc.text(variant, MARGIN + 11.5, y + 6.6 + titleLines.length * 3.9);
      }

      const midY = y + rowH / 2 + 1.4;
      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.4);
      doc.text(String(quantity), colQtyX, midY, { align: "center" });
      doc.text(money(rate), colRateX, midY, { align: "right" });

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.7);
      doc.text(money(lineTotal), colAmtX, midY, { align: "right" });

      y += rowH;
    });
  } else {
    doc.setDrawColor(...COLORS.border);
    doc.line(MARGIN, y + 11, PAGE_W - MARGIN, y + 11);
    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text("No vehicle details available.", MARGIN + 5, y + 7);
    y += 11;
  }

  if (remainingVehicles.length > 0) {
    doc.setFillColor(...COLORS.blueBg);
    doc.rect(MARGIN, y, CONTENT_W, 8.5, "F");
    doc.setTextColor(...COLORS.blueText);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.text(
      `${remainingVehicles.length} additional vehicle line${
        remainingVehicles.length === 1 ? "" : "s"
      } continued on the next page.`,
      MARGIN + 5,
      y + 5.5
    );
    y += 8.5;
  }

  y += 7;

  /* ----------------------------------------
     5. NOTES + PAYMENT SUMMARY (Side by Side)
  ---------------------------------------- */
  const summaryW = 84;
  const summaryX = PAGE_W - MARGIN - summaryW;
  const summaryStartY = y;

  if (remarks) {
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("NOTES / REMARKS", MARGIN, summaryStartY + 5);

    doc.setDrawColor(...COLORS.orange);
    doc.setLineWidth(0.6);
    doc.line(MARGIN, summaryStartY + 7, MARGIN + 28, summaryStartY + 7);
    doc.setLineWidth(0.35);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    addWrappedText(
      doc,
      remarks,
      MARGIN,
      summaryStartY + 12,
      summaryX - MARGIN - 8,
      4.5
    );
  }

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...COLORS.borderStrong);
  doc.setLineWidth(0.45);
  doc.roundedRect(summaryX, summaryStartY, summaryW, 43.5, 3, 3, "FD");

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.text("Total Fare", summaryX + 5.5, summaryStartY + 9.5);
  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "bold");
  doc.text(money(totalAmount), summaryX + summaryW - 5.5, summaryStartY + 9.5, {
    align: "right",
  });

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.text("Advance Paid", summaryX + 5.5, summaryStartY + 18);
  doc.setTextColor(...COLORS.greenText);
  doc.setFont("helvetica", "bold");
  doc.text(
    money(advanceAmount),
    summaryX + summaryW - 5.5,
    summaryStartY + 18,
    { align: "right" }
  );

  doc.setFillColor(...COLORS.bgOrangeTint);
  doc.roundedRect(summaryX + 3, summaryStartY + 24, summaryW - 6, 12, 2, 2, "F");

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Balance Due", summaryX + 6, summaryStartY + 31.4);
  doc.setTextColor(...COLORS.orange);
  doc.setFontSize(11.2);
  doc.text(
    money(balanceAmount),
    summaryX + summaryW - 6,
    summaryStartY + 31.4,
    { align: "right" }
  );

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.text(
    "All amounts in Indian Rupees (INR)",
    summaryX + summaryW / 2,
    summaryStartY + 40.5,
    { align: "center" }
  );

  y = summaryStartY + 51;

  /* ----------------------------------------
     6. TERMS & AUTHORISED SIGNATORY
  ---------------------------------------- */
  doc.setDrawColor(...COLORS.border);
  doc.line(MARGIN, y, PAGE_W - MARGIN, y);
  y += 5;

  const sigW = 74;
  const termsW = CONTENT_W - sigW - 8;

  let ty = y;
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("TERMS & IMPORTANT INFORMATION", MARGIN, ty);
  ty += 4.8;

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.1);

  const terms = [
    "Advance booking confirmation issued against your digital request with Khatu Rides Travels Co.",
    "Toll tax, parking, state entry permit, or waiting charges are payable separately unless included.",
    "Not a tax invoice unless issued separately; support at www.khaturidescg.in or +91 98936 94232.",
  ];

  terms.forEach((term) => {
    ty = addWrappedText(doc, `•  ${term}`, MARGIN, ty, termsW, 3.6);
    ty += 1.1;
  });

  await drawAuthorisedSignatory(
    doc,
    booking.signatory,
    PAGE_W - MARGIN - sigW,
    y - 1,
    sigW
  );

  /* ----------------------------------------
     7. SECOND PAGE (IF OVERFLOW)
  ---------------------------------------- */
  const totalPages = remainingVehicles.length > 0 ? 2 : 1;

  if (remainingVehicles.length > 0) {
    startNewPage();

    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("ADDITIONAL VEHICLE RESERVATION", MARGIN, 18);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(`Booking #${bookingNo}  •  ${customerName}`, MARGIN, 24);

    let p2y = 32;
    p2y = drawVehicleHeader(p2y);

    remainingVehicles.forEach((vehicle, index) => {
      const quantity = num(vehicle.quantity);
      const rate = num(vehicle.ratePerVehicle);
      const lineTotal = num(vehicle.total) || quantity * rate;
      const vehicleName = clean(vehicle.vehicleType, "Vehicle");
      const variant = clean(vehicle.variant, "");
      const rowH = 11.5;

      if (index % 2 === 1) {
        doc.setFillColor(...COLORS.bgStripe);
        doc.rect(MARGIN, p2y, CONTENT_W, rowH, "F");
      }

      doc.setDrawColor(...COLORS.border);
      doc.line(MARGIN, p2y + rowH, PAGE_W - MARGIN, p2y + rowH);

      doc.setFillColor(...COLORS.bgOrangeTint);
      doc.roundedRect(MARGIN + 4, p2y + 3.1, 5.2, 5.2, 1, 1, "F");
      doc.setTextColor(...COLORS.orange);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.8);
      doc.text(String(maxRowsFirstPage + index + 1), MARGIN + 6.6, p2y + 6.6, {
        align: "center",
      });

      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.6);
      doc.text(vehicleName, MARGIN + 11.5, p2y + 6.6);

      if (variant && variant !== "-") {
        doc.setTextColor(...COLORS.textMuted);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.4);
        doc.text(variant, MARGIN + 11.5, p2y + 10.2);
      }

      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.4);
      doc.text(String(quantity), colQtyX, p2y + 7.2, { align: "center" });
      doc.text(money(rate), colRateX, p2y + 7.2, { align: "right" });

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.7);
      doc.text(money(lineTotal), colAmtX, p2y + 7.2, { align: "right" });

      p2y += rowH;
    });

    p2y += 10;
    doc.setFillColor(...COLORS.bgLight);
    doc.setDrawColor(...COLORS.borderStrong);
    doc.roundedRect(MARGIN, p2y, CONTENT_W, 26, 2.5, 2.5, "FD");
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(`Booking #${bookingNo}  •  ${customerName}`, MARGIN + 6, p2y + 9);
    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(`Journey: ${journeyDate}  |  ${pickup} -> ${destination}`, MARGIN + 6, p2y + 16);
    doc.text(
      `Total: ${money(totalAmount)}  |  Advance: ${money(advanceAmount)}  |  Balance: ${money(balanceAmount)}`,
      MARGIN + 6,
      p2y + 22
    );
  }

  /* ----------------------------------------
     8. MULTICOLOR FOOTER ON ALL PAGES
  ---------------------------------------- */
  const pageCount = doc.getNumberOfPages();
  for (let p = 1; p <= pageCount; p++) {
    doc.setPage(p);
    drawPremiumFooter(doc, p, totalPages);
  }

  return doc.output("blob");
}

/* ============================================================
   DOWNLOAD
============================================================ */

export async function downloadAdvanceBookingPdf(
  booking: AdvanceBookingPdfData
): Promise<Blob> {
  const blob = await generateAdvanceBookingPdf(booking);

  if (!blob || blob.size === 0) {
    throw new Error("Generated advance booking PDF is empty.");
  }

  const safeBookingNumber = clean(booking.bookingNumber, "Booking").replace(
    /[^a-zA-Z0-9-_]/g,
    "-"
  );

  const fileName = `Khatu-Rides-Advance-Booking-${safeBookingNumber}.pdf`;
  const url = URL.createObjectURL(blob);

  try {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  return blob;
}