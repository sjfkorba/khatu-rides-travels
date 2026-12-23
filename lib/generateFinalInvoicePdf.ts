import jsPDF from "jspdf";

type VehicleLine = {
  vehicleType?: string;
  variant?: string;
  quantity?: number;
  ratePerVehicle?: number;
  total?: number;
};

type Payment = {
  id?: string;
  amount?: number;
  paymentDate?: string;
  paymentMode?: string;
  transactionId?: string;
  note?: string;
};

export type AuthorisedSignatoryOptions = {
  signatoryName?: string;
  designation?: string;
  signatureImageUrl?: string; // Optional PNG/JPG data URL or path
  sealImageUrl?: string; // Optional round seal PNG/JPG data URL or path
  showDigitalSeal?: boolean; // Fallback vector seal if sealImageUrl not passed
};

export type FinalInvoiceData = {
  bookingNumber: string;
  bookingType?: string;
  bookingDate?: string;
  journeyDate?: string;
  pickupTime?: string;

  customerName: string;
  customerMobile: string;

  pickupLocation: string;
  dropLocation: string;

  vehicles: VehicleLine[];

  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;

  status?: string;
  remarks?: string;

  payments?: Payment[];
  signatory?: AuthorisedSignatoryOptions;
};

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
  tagline: "Digital Cab & Intercity Travel Network",
  phone: "+91 98936 94232  |  +91 92441 37353",
  website: "www.khaturidescg.in",
  logoPath: "/new_logo.png", // Main header logo in /public
  watermarkIconPath: "/logo.png", // Icon-only mark in /public for watermark
};

// Brand + Multicolor Accent Palette
const COLORS = {
  navy: [5, 27, 58] as [number, number, number],
  navyDeep: [3, 18, 40] as [number, number, number],
  orange: [249, 115, 22] as [number, number, number],
  amber: [245, 158, 11] as [number, number, number],
  teal: [13, 148, 136] as [number, number, number],
  indigo: [79, 70, 229] as [number, number, number],
  textDark: [15, 23, 42] as [number, number, number],
  textMuted: [100, 116, 139] as [number, number, number],
  bgLight: [248, 250, 252] as [number, number, number],
  bgStripe: [244, 247, 251] as [number, number, number],
  bgOrangeTint: [255, 247, 237] as [number, number, number],
  border: [226, 232, 240] as [number, number, number],
  borderStrong: [203, 213, 225] as [number, number, number],
  greenText: [21, 128, 61] as [number, number, number],
  greenBg: [220, 252, 231] as [number, number, number],
  redText: [185, 28, 28] as [number, number, number],
  redBg: [254, 226, 226] as [number, number, number],
};

function money(value: number) {
  return `Rs. ${Math.round(Number(value || 0)).toLocaleString("en-IN")}`;
}

function safe(value: unknown) {
  return String(value ?? "").trim() || "-";
}

function formatDate(value?: string) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function addWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  width: number,
  lineHeight = 4.5
) {
  const lines = doc.splitTextToSize(text, width);
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

/**
 * Loads an image as a Data URL for jsPDF embedding.
 * Preserves aspect ratio and handles missing image gracefully.
 */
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

/**
 * Draws the center icon-only watermark on the current page.
 */
function drawCenterWatermark(
  doc: jsPDF,
  watermark: { dataUrl: string; aspect: number } | null,
  pageWidth: number,
  pageHeight: number
) {
  if (!watermark) return;

  const GStateCtor = (doc as unknown as { GState?: new (opts: { opacity: number; "stroke-opacity"?: number }) => unknown }).GState;
  const setGStateFn = (doc as unknown as { setGState?: (gState: unknown) => void }).setGState;

  doc.saveGraphicsState();
  if (GStateCtor && setGStateFn) {
    setGStateFn.call(doc, new GStateCtor({ opacity: 0.065, "stroke-opacity": 0.065 }));
  }

  const maxSize = 86;
  let w = maxSize;
  let h = maxSize;
  if (watermark.aspect >= 1) {
    h = maxSize / watermark.aspect;
  } else {
    w = maxSize * watermark.aspect;
  }

  const x = (pageWidth - w) / 2;
  const y = (pageHeight - h) / 2 - 4;
  doc.addImage(watermark.dataUrl, "PNG", x, y, w, h);
  doc.restoreGraphicsState();
}

/**
 * Draws a multicolor premium footer across the bottom of the page.
 */
function drawPremiumFooter(doc: jsPDF, pageWidth: number, pageHeight: number) {
  const footerH = 24;
  const topY = pageHeight - footerH;

  // Multicolor top ribbon (Navy -> Indigo -> Teal -> Amber -> Orange)
  const segments: Array<{ color: [number, number, number]; ratio: number }> = [
    { color: COLORS.navy, ratio: 0.24 },
    { color: COLORS.indigo, ratio: 0.16 },
    { color: COLORS.teal, ratio: 0.18 },
    { color: COLORS.amber, ratio: 0.18 },
    { color: COLORS.orange, ratio: 0.24 },
  ];

  let cursorX = 0;
  segments.forEach((seg) => {
    const segW = pageWidth * seg.ratio;
    doc.setFillColor(...seg.color);
    doc.rect(cursorX, topY, segW + 0.3, 2.2, "F");
    cursorX += segW;
  });

  // Main dark base
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, topY + 2.2, pageWidth, footerH - 2.2, "F");

  // Subtle dual-tone corner glow accents inside footer
  doc.setFillColor(...COLORS.teal);
  doc.rect(0, topY + 2.2, 4.5, footerH - 2.2, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(pageWidth - 4.5, topY + 2.2, 4.5, footerH - 2.2, "F");

  // Centered brand message with multicolor dot accents
  const centerX = pageWidth / 2;
  const line1Y = pageHeight - 13.8;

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

  // Multicolor mini dots
  const dotY = pageHeight - 9.8;
  const dotColors = [COLORS.orange, COLORS.amber, COLORS.teal, COLORS.indigo];
  dotColors.forEach((col, i) => {
    doc.setFillColor(...col);
    doc.circle(centerX - 9 + i * 6, dotY, 1.05, "F");
  });

  // Contact & network line
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.1);
  doc.setTextColor(226, 232, 240);
  doc.text(
    `${COMPANY.website}   •   ${COMPANY.phone}   •   CG • JH • BR • UP • OD`,
    centerX,
    pageHeight - 4.8,
    { align: "center" }
  );
}

/**
 * Draws Authorised Signatory block with optional real seal/signature images
 * and a clean digital stamp fallback.
 */
async function drawAuthorisedSignatory(
  doc: jsPDF,
  signatory: AuthorisedSignatoryOptions | undefined,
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

  // Card container
  const boxH = 34;
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.borderStrong);
  doc.setLineWidth(0.35);
  doc.roundedRect(x, y, width, boxH, 2.5, 2.5, "FD");

  // Top multicolor accent strip inside signatory box
  doc.setFillColor(...COLORS.navy);
  doc.rect(x + 2, y, width * 0.55, 1.2, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(x + 2 + width * 0.55, y, width * 0.45 - 4, 1.2, "F");

  // Seal (left side of box)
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
    doc.text("KHATU RIDES", sealCenterX, sealCenterY - 1.5, { align: "center" });
    doc.setTextColor(...COLORS.orange);
    doc.setFontSize(4.7);
    doc.text("VERIFIED SEAL", sealCenterX, sealCenterY + 2.4, { align: "center" });
    doc.restoreGraphicsState();
  }

  // Signature (right side of box)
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

  // Signature line
  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.5);
  doc.line(sigAreaX, y + 19.5, sigAreaX + sigAreaW, y + 19.5);

  // Name & designation
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.text(name, sigAreaX + sigAreaW / 2, y + 24.5, { align: "center" });

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text(designation, sigAreaX + sigAreaW / 2, y + 29.5, { align: "center" });
}

export async function generateFinalInvoicePdf(data: FinalInvoiceData) {
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  const [logo, watermarkIcon] = await Promise.all([
    loadImageAsset(COMPANY.logoPath),
    loadImageAsset(COMPANY.watermarkIconPath).then(
      (res) => res ?? loadImageAsset(COMPANY.logoPath)
    ),
  ]);

  // Draw watermark on page 1
  drawCenterWatermark(doc, watermarkIcon, pageWidth, pageHeight);

  /* ----------------------------------------
     1. TOP MULTICOLOR BRAND ACCENT BAR
  ---------------------------------------- */
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, pageWidth * 0.52, 3.5, "F");
  doc.setFillColor(...COLORS.teal);
  doc.rect(pageWidth * 0.52, 0, pageWidth * 0.16, 3.5, "F");
  doc.setFillColor(...COLORS.amber);
  doc.rect(pageWidth * 0.68, 0, pageWidth * 0.12, 3.5, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(pageWidth * 0.8, 0, pageWidth * 0.2, 3.5, "F");

  /* ----------------------------------------
     2. HEADER (White BG so new_logo.png pops)
  ---------------------------------------- */
  if (logo) {
    const logoH = 18;
    const logoW = Math.min(logoH * logo.aspect, 75);
    doc.addImage(logo.dataUrl, "PNG", margin, 10, logoW, logoH);
  } else {
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(COMPANY.name, margin, 20);
  }

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.text(`Online Booking: ${COMPANY.website}`, margin, 32);
  doc.text(`24x7 Support: ${COMPANY.phone}`, margin, 36.5);

  // Right Side: Invoice Title & Status Badge
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("TRAVEL INVOICE", pageWidth - margin, 17, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.orange);
  doc.text(`#${safe(data.bookingNumber)}`, pageWidth - margin, 23, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.textMuted);
  doc.text(
    `Invoice Date: ${formatDate(data.bookingDate)}`,
    pageWidth - margin,
    28.5,
    { align: "right" }
  );

  // Dynamic Status Pill
  const statusText = safe(
    data.status || (data.balanceAmount <= 0 ? "PAID" : "PENDING")
  ).toUpperCase();
  const isPaid = statusText === "PAID" || data.balanceAmount <= 0;
  doc.setFillColor(...(isPaid ? COLORS.greenBg : COLORS.redBg));
  doc.roundedRect(pageWidth - margin - 26, 31.5, 26, 6, 1.5, 1.5, "F");
  doc.setTextColor(...(isPaid ? COLORS.greenText : COLORS.redText));
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.text(statusText, pageWidth - margin - 13, 35.6, { align: "center" });

  // Digital Presence / Service Network Strip (No physical office address)
  let y = 41.5;
  const networkText = `OUR SERVICES ON ACTIVE CITIES:  ${SERVICE_CITIES.join("  •  ")}`;
  const networkLines = doc.splitTextToSize(networkText, contentWidth - 10);
  const stripH = Math.max(8.5, 4.5 + networkLines.length * 3.6);

  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(margin, y, contentWidth, stripH, 1.8, 1.8, "FD");
  doc.setFillColor(...COLORS.orange);
  doc.rect(margin, y, 1.6, stripH, "F");

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.1);
  doc.text(networkLines, margin + 5, y + 5.2);

  y += stripH + 5;

  /* ----------------------------------------
     3. CUSTOMER & JOURNEY CARDS
  ---------------------------------------- */
  const cardGap = 6;
  const cardW = (contentWidth - cardGap) / 2;
  const cardY = y;

  const pickupLines = doc.splitTextToSize(safe(data.pickupLocation), cardW - 24);
  const dropLines = doc.splitTextToSize(safe(data.dropLocation), cardW - 24);
  const cardH = Math.max(36, 22 + (pickupLines.length + dropLines.length) * 4.2);

  // Left Card
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(margin, cardY, cardW, cardH, 2.5, 2.5, "FD");
  doc.setFillColor(...COLORS.navy);
  doc.rect(margin, cardY + 3, 1.2, 8, "F");

  doc.setTextColor(...COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("BILLED TO (CUSTOMER)", margin + 5, cardY + 8);

  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text(safe(data.customerName), margin + 5, cardY + 15);

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(`Mobile:  ${safe(data.customerMobile)}`, margin + 5, cardY + 21.5);
  doc.text(`Booking Type:  ${safe(data.bookingType)}`, margin + 5, cardY + 27);
  doc.text(
    `Journey Date:  ${formatDate(data.journeyDate)}`,
    margin + 5,
    cardY + 32.5
  );

  // Right Card
  const rightX = margin + cardW + cardGap;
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
  jy = addWrappedText(doc, safe(data.pickupLocation), rightX + 20, jy, cardW - 24, 4.2);

  jy += 1.5;
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.text("Drop:", rightX + 5, jy);
  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "normal");
  jy = addWrappedText(doc, safe(data.dropLocation), rightX + 20, jy, cardW - 24, 4.2);

  jy += 2;
  doc.setTextColor(...COLORS.textMuted);
  doc.text(`Pickup Time:  ${safe(data.pickupTime)}`, rightX + 5, jy);

  y = cardY + cardH + 7.5;

  /* ----------------------------------------
     4. VEHICLE / SERVICE TABLE
  ---------------------------------------- */
  const colQtyX = margin + contentWidth * 0.62;
  const colRateX = margin + contentWidth * 0.79;
  const colAmtX = pageWidth - margin - 5;
  const descMaxW = colQtyX - (margin + 16);

  const startNewPage = () => {
    doc.addPage();
    drawCenterWatermark(doc, watermarkIcon, pageWidth, pageHeight);
  };

  const drawVehicleHeader = (topY: number) => {
    doc.setFillColor(...COLORS.navy);
    doc.roundedRect(margin, topY, contentWidth, 10, 2.2, 2.2, "F");
    doc.setFillColor(...COLORS.orange);
    doc.rect(margin + 2, topY + 9.2, contentWidth - 4, 0.8, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.text("VEHICLE / SERVICE DESCRIPTION", margin + 5, topY + 6.4);
    doc.text("QTY", colQtyX, topY + 6.4, { align: "center" });
    doc.text("RATE", colRateX, topY + 6.4, { align: "right" });
    doc.text("AMOUNT", colAmtX, topY + 6.4, { align: "right" });
    return topY + 10;
  };

  y = drawVehicleHeader(y);
  const vehicles = Array.isArray(data.vehicles) ? data.vehicles : [];

  if (vehicles.length > 0) {
    vehicles.forEach((vehicle, index) => {
      const baseType = safe(vehicle.vehicleType);
      const variant =
        vehicle.variant && vehicle.variant !== "-" ? vehicle.variant.trim() : "";
      const qty = Number(vehicle.quantity || 0);
      const rate = Number(vehicle.ratePerVehicle || 0);
      const total = Number(vehicle.total || qty * rate);

      const titleLines = doc.splitTextToSize(baseType, descMaxW);
      const hasVariant = Boolean(variant);
      const rowH = Math.max(
        11.5,
        6.5 + titleLines.length * 4.2 + (hasVariant ? 3.8 : 0)
      );

      if (y + rowH > pageHeight - 68) {
        startNewPage();
        y = drawVehicleHeader(18);
      }

      if (index % 2 === 1) {
        doc.setFillColor(...COLORS.bgStripe);
        doc.rect(margin, y, contentWidth, rowH, "F");
      }

      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(margin, y + rowH, pageWidth - margin, y + rowH);

      doc.setFillColor(...COLORS.bgOrangeTint);
      doc.roundedRect(margin + 4, y + 3.1, 5.2, 5.2, 1, 1, "F");
      doc.setTextColor(...COLORS.orange);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.8);
      doc.text(String(index + 1), margin + 6.6, y + 6.6, { align: "center" });

      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.6);
      doc.text(titleLines, margin + 11.5, y + 6.6);

      if (hasVariant) {
        doc.setTextColor(...COLORS.textMuted);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.4);
        doc.text(variant, margin + 11.5, y + 6.6 + titleLines.length * 3.9);
      }

      const midY = y + rowH / 2 + 1.4;
      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.4);
      doc.text(String(qty), colQtyX, midY, { align: "center" });
      doc.text(money(rate), colRateX, midY, { align: "right" });

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.7);
      doc.text(money(total), colAmtX, midY, { align: "right" });

      y += rowH;
    });
  } else {
    doc.setDrawColor(...COLORS.border);
    doc.line(margin, y + 11, pageWidth - margin, y + 11);
    doc.setTextColor(...COLORS.textDark);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text("Travel / Cab Service", margin + 5, y + 7);
    y += 11;
  }

  y += 7;

  /* ----------------------------------------
     5. SUMMARY BOX + REMARKS
  ---------------------------------------- */
  const summaryW = 84;
  const summaryX = pageWidth - margin - summaryW;

  if (y + 46 > pageHeight - 60) {
    startNewPage();
    y = 20;
  }

  const summaryStartY = y;

  if (data.remarks) {
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("NOTES / REMARKS", margin, summaryStartY + 5);

    doc.setDrawColor(...COLORS.orange);
    doc.setLineWidth(0.6);
    doc.line(margin, summaryStartY + 7, margin + 28, summaryStartY + 7);
    doc.setLineWidth(0.35);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    addWrappedText(
      doc,
      data.remarks,
      margin,
      summaryStartY + 12,
      summaryX - margin - 8,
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
  doc.text(money(data.totalAmount), summaryX + summaryW - 5.5, summaryStartY + 9.5, {
    align: "right",
  });

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.text("Amount Paid", summaryX + 5.5, summaryStartY + 18);
  doc.setTextColor(...COLORS.greenText);
  doc.setFont("helvetica", "bold");
  doc.text(money(data.paidAmount), summaryX + summaryW - 5.5, summaryStartY + 18, {
    align: "right",
  });

  doc.setFillColor(...COLORS.bgOrangeTint);
  doc.roundedRect(summaryX + 3, summaryStartY + 24, summaryW - 6, 12, 2, 2, "F");

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("Balance Due", summaryX + 6, summaryStartY + 31.4);
  doc.setTextColor(...COLORS.orange);
  doc.setFontSize(11.2);
  doc.text(money(data.balanceAmount), summaryX + summaryW - 6, summaryStartY + 31.4, {
    align: "right",
  });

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
     6. PAYMENT HISTORY TABLE
  ---------------------------------------- */
  const payments = Array.isArray(data.payments) ? data.payments : [];
  if (payments.length > 0) {
    const colModeX = margin + contentWidth * 0.28;
    const colRefX = margin + contentWidth * 0.54;
    const colPayAmtX = pageWidth - margin - 5;

    const drawPaymentHeader = (topY: number) => {
      doc.setTextColor(...COLORS.navy);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("PAYMENT HISTORY", margin, topY);
      const barY = topY + 3.5;

      doc.setFillColor(...COLORS.navy);
      doc.roundedRect(margin, barY, contentWidth, 8.8, 2, 2, "F");
      doc.setFillColor(...COLORS.orange);
      doc.rect(margin + 2, barY + 8, contentWidth - 4, 0.8, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7.5);
      doc.text("DATE", margin + 5, barY + 5.7);
      doc.text("PAYMENT MODE", colModeX, barY + 5.7);
      doc.text("TRANSACTION / REF ID", colRefX, barY + 5.7);
      doc.text("AMOUNT", colPayAmtX, barY + 5.7, { align: "right" });
      return barY + 8.8;
    };

    if (y > pageHeight - 74) {
      startNewPage();
      y = 20;
    }

    y = drawPaymentHeader(y);

    payments.forEach((payment, idx) => {
      const refLines = doc.splitTextToSize(
        safe(payment.transactionId),
        colPayAmtX - colRefX - 24
      );
      const rowH = Math.max(10, 5.5 + refLines.length * 3.8);

      if (y + rowH > pageHeight - 66) {
        startNewPage();
        y = drawPaymentHeader(18);
      }

      if (idx % 2 === 1) {
        doc.setFillColor(...COLORS.bgStripe);
        doc.rect(margin, y, contentWidth, rowH, "F");
      }

      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(margin, y + rowH, pageWidth - margin, y + rowH);

      const midY = y + rowH / 2 + 1.3;
      doc.setTextColor(...COLORS.textDark);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.9);
      doc.text(formatDate(payment.paymentDate), margin + 5, midY);

      const modeText = safe(payment.paymentMode);
      doc.setFillColor(...COLORS.bgLight);
      doc.roundedRect(colModeX - 1, y + 2.2, 24, 5.6, 1.2, 1.2, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.3);
      doc.text(modeText, colModeX + 11, y + 5.9, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.8);
      doc.text(refLines, colRefX, y + 6.2);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.text(money(Number(payment.amount || 0)), colPayAmtX, midY, {
        align: "right",
      });

      y += rowH;
    });

    y += 7;
  }

  /* ----------------------------------------
     7. TERMS & AUTHORISED SIGNATORY (Seal + Sign)
  ---------------------------------------- */
  const bottomBlockH = 44;
  if (y + bottomBlockH > pageHeight - 30) {
    startNewPage();
    y = 20;
  }

  doc.setDrawColor(...COLORS.border);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5;

  const sigW = 74;
  const termsW = contentWidth - sigW - 8;

  // Terms (left)
  let ty = y;
  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("TERMS & IMPORTANT INFORMATION", margin, ty);
  ty += 4.8;

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.1);

  const terms = [
    "Computer-generated invoice issued against your digital booking with Khatu Rides Travels Co.",
    "Toll tax, parking, state entry permit, or waiting charges are extra unless explicitly included.",
    "Keep this receipt for travel records; support at www.khaturidescg.in or +91 98936 94232.",
  ];

  terms.forEach((term) => {
    ty = addWrappedText(doc, `•  ${term}`, margin, ty, termsW, 3.6);
    ty += 1.1;
  });

  // Authorised Signatory + Seal (right)
  await drawAuthorisedSignatory(
    doc,
    data.signatory,
    pageWidth - margin - sigW,
    y - 1,
    sigW
  );

  /* ----------------------------------------
     8. MULTICOLOR FOOTER ON EVERY PAGE
  ---------------------------------------- */
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    drawPremiumFooter(doc, pageWidth, pageHeight);
  }

  return doc;
}

/**
 * Direct PDF Download
 */
export async function downloadFinalInvoicePdf(data: FinalInvoiceData) {
  const doc = await generateFinalInvoicePdf(data);
  const filename = `Khatu-Rides-Invoice-${data.bookingNumber || "Booking"}.pdf`;
  doc.save(filename);
}

/**
 * Direct PDF Print (Exports ONLY the generated PDF, not the web UI)
 */
export async function printFinalInvoicePdf(data: FinalInvoiceData) {
  const doc = await generateFinalInvoicePdf(data);
  doc.autoPrint();
  const blobUrl = doc.output("bloburl");
  window.open(blobUrl, "_blank");
}