import jsPDF from "jspdf";

export type PaymentReceiptSignatory = {
  signatoryName?: string;
  designation?: string;
  signatureImageUrl?: string;
  sealImageUrl?: string;
  showDigitalSeal?: boolean;
};

export type PaymentReceiptData = {
  bookingNumber: string;
  bookingType?: string;

  customerName: string;
  customerMobile: string;

  paymentId?: string;
  paymentDate: string;
  paymentMode: string;
  transactionId?: string;
  amount: number;

  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;

  note?: string;
  signatory?: PaymentReceiptSignatory;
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
  phone: "+91 98936 94232  |  +91 92441 37353",
  website: "www.khaturidescg.in",
  logoCandidates: ["/new_logo.png", "/logo.png"],
  watermarkCandidates: ["/new_logo_icon.png", "/new_logo.png", "/logo.png"],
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
  value: string,
  x: number,
  y: number,
  width: number,
  lineHeight = 4.2
) {
  const lines = doc.splitTextToSize(safe(value), width) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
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

function drawTopMulticolorBar(doc: jsPDF, pageWidth: number) {
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, pageWidth * 0.52, 3.5, "F");
  doc.setFillColor(...COLORS.teal);
  doc.rect(pageWidth * 0.52, 0, pageWidth * 0.16, 3.5, "F");
  doc.setFillColor(...COLORS.amber);
  doc.rect(pageWidth * 0.68, 0, pageWidth * 0.12, 3.5, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(pageWidth * 0.8, 0, pageWidth * 0.2, 3.5, "F");
}

function drawCenterWatermark(
  doc: jsPDF,
  watermark: { dataUrl: string; aspect: number } | null,
  pageWidth: number,
  pageHeight: number
) {
  if (!watermark) return;

  const GStateCtor = (
    doc as unknown as {
      GState?: new (opts: { opacity: number; "stroke-opacity"?: number }) => unknown;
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

  const x = (pageWidth - w) / 2;
  const y = (pageHeight - h) / 2 - 4;
  doc.addImage(watermark.dataUrl, "PNG", x, y, w, h);
  doc.restoreGraphicsState();
}

function drawPremiumFooter(doc: jsPDF, pageWidth: number, pageHeight: number) {
  const footerH = 24;
  const topY = pageHeight - footerH;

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

  doc.setFillColor(...COLORS.navy);
  doc.rect(0, topY + 2.2, pageWidth, footerH - 2.2, "F");

  doc.setFillColor(...COLORS.teal);
  doc.rect(0, topY + 2.2, 4.5, footerH - 2.2, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(pageWidth - 4.5, topY + 2.2, 4.5, footerH - 2.2, "F");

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

  const dotY = pageHeight - 9.8;
  const dotColors = [COLORS.orange, COLORS.amber, COLORS.teal, COLORS.indigo];
  dotColors.forEach((col, i) => {
    doc.setFillColor(...col);
    doc.circle(centerX - 9 + i * 6, dotY, 1.05, "F");
  });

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

async function drawAuthorisedSignatory(
  doc: jsPDF,
  signatory: PaymentReceiptSignatory | undefined,
  x: number,
  y: number,
  width: number
) {
  const name = signatory?.signatoryName?.trim() || "Authorised Signatory";
  const designation = signatory?.designation?.trim() || `For ${COMPANY.name}`;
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
    doc.text("KHATU RIDES", sealCenterX, sealCenterY - 1.5, { align: "center" });
    doc.setTextColor(...COLORS.orange);
    doc.setFontSize(4.7);
    doc.text("VERIFIED SEAL", sealCenterX, sealCenterY + 2.4, { align: "center" });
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
   PDF GENERATOR
============================================================ */

export async function generatePaymentReceiptPdf(data: PaymentReceiptData) {
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  const [logo, watermarkIcon] = await Promise.all([
    loadFirstAvailable(COMPANY.logoCandidates),
    loadFirstAvailable(COMPANY.watermarkCandidates),
  ]);

  // 1. Watermark + Top Multicolor Bar
  drawCenterWatermark(doc, watermarkIcon, pageWidth, pageHeight);
  drawTopMulticolorBar(doc, pageWidth);

  // 2. Header (White BG matching Final Tax Invoice)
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

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.text("PAYMENT RECEIPT", pageWidth - margin, 17, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.orange);
  doc.text(`#${safe(data.paymentId || data.bookingNumber)}`, pageWidth - margin, 23, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.textMuted);
  doc.text(`Receipt Date: ${formatDate(data.paymentDate)}`, pageWidth - margin, 28.5, {
    align: "right",
  });

  const isCleared = Number(data.balanceAmount || 0) <= 0;
  doc.setFillColor(...(isCleared ? COLORS.greenBg : COLORS.redBg));
  doc.roundedRect(pageWidth - margin - 28, 31.5, 28, 6, 1.5, 1.5, "F");
  doc.setTextColor(...(isCleared ? COLORS.greenText : COLORS.redText));
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.text(isCleared ? "SETTLED" : "RECEIVED", pageWidth - margin - 14, 35.5, {
    align: "center",
  });

  // Digital Presence & Active Cities Strip (No Korba address)
  let y = 41.5;
  const networkText = `DIGITAL PRESENCE & ACTIVE CITIES:  ${SERVICE_CITIES.join("  •  ")}`;
  const networkLines = doc.splitTextToSize(networkText, contentWidth - 10) as string[];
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

  // 3. Receipt Meta & Customer/Booking Cards
  const cardGap = 6;
  const cardW = (contentWidth - cardGap) / 2;
  const cardH = 42;

  // Left Card: Receipt Details
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(margin, y, cardW, cardH, 2.5, 2.5, "FD");
  doc.setFillColor(...COLORS.navy);
  doc.rect(margin, y + 3, 1.2, 8, "F");

  doc.setTextColor(...COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("RECEIPT DETAILS", margin + 5, y + 8);

  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text(safe(data.paymentId || "Payment Receipt"), margin + 5, y + 15.5);

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.text(`Payment Date:  ${formatDate(data.paymentDate)}`, margin + 5, y + 22.5);
  doc.text(`Payment Mode:  ${safe(data.paymentMode)}`, margin + 5, y + 29);
  y = y; // keep cardY
  const refLines = doc.splitTextToSize(
    `Ref ID:  ${safe(data.transactionId || "Not provided")}`,
    cardW - 10
  ) as string[];
  doc.text(refLines, margin + 5, y + 35.5);

  // Right Card: Customer & Booking
  const rightX = margin + cardW + cardGap;
  doc.setFillColor(...COLORS.bgLight);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(rightX, y, cardW, cardH, 2.5, 2.5, "FD");
  doc.setFillColor(...COLORS.orange);
  doc.rect(rightX, y + 3, 1.2, 8, "F");

  doc.setTextColor(...COLORS.orange);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("CUSTOMER & BOOKING", rightX + 5, y + 8);

  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(safe(data.customerName), rightX + 5, y + 15.5);

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.text(`Mobile:  ${safe(data.customerMobile)}`, rightX + 5, y + 22.5);
  doc.text(`Booking #:  ${safe(data.bookingNumber)}`, rightX + 5, y + 29);
  doc.text(
    `Type:  ${safe(data.bookingType || "Advance Booking")}`,
    rightX + 5,
    y + 35.5
  );

  y += cardH + 7;

  // 4. Payment Received Banner
  doc.setFillColor(...COLORS.navy);
  doc.roundedRect(margin, y, contentWidth, 32, 3, 3, "F");
  doc.setFillColor(...COLORS.orange);
  doc.rect(margin, y, 2.5, 32, "F");

  doc.setTextColor(...COLORS.amber);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("PAYMENT RECEIVED", margin + 8, y + 10);

  doc.setTextColor(226, 232, 240);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(
    `Acknowledged via ${safe(data.paymentMode)} towards Booking #${safe(data.bookingNumber)}`,
    margin + 8,
    y + 21
  );

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(money(data.amount), margin + contentWidth - 8, y + 19.5, {
    align: "right",
  });

  y += 40;

  // 5. Note (Left) + Booking Payment Summary Card (Right)
  const summaryW = 84;
  const summaryX = margin + contentWidth - summaryW;
  const summaryStartY = y;

  if (data.note) {
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("PAYMENT NOTE", margin, summaryStartY + 5);

    doc.setDrawColor(...COLORS.orange);
    doc.setLineWidth(0.6);
    doc.line(margin, summaryStartY + 7, margin + 28, summaryStartY + 7);
    doc.setLineWidth(0.35);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    addWrappedText(
      doc,
      data.note,
      margin,
      summaryStartY + 12.5,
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
  doc.text("Total Booking", summaryX + 5.5, summaryStartY + 9.5);
  doc.setTextColor(...COLORS.textDark);
  doc.setFont("helvetica", "bold");
  doc.text(money(data.totalAmount), summaryX + summaryW - 5.5, summaryStartY + 9.5, {
    align: "right",
  });

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.text("Total Paid", summaryX + 5.5, summaryStartY + 18);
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

  y = summaryStartY + 53;

  // 6. Terms & Authorised Signatory (Seal + Sign)
  doc.setDrawColor(...COLORS.border);
  doc.line(margin, y, margin + contentWidth, y);
  y += 5.5;

  const sigW = 74;
  const termsW = contentWidth - sigW - 8;
  let ty = y;

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("RECEIPT ACKNOWLEDGEMENT", margin, ty);
  ty += 5;

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);

  const terms = [
    "This receipt acknowledges the payment received against the booking mentioned above.",
    "Subject to realization in case of cheque, bank transfer, or digital gateway settlement.",
    `For support visit ${COMPANY.website} or call ${COMPANY.phone}.`,
  ];

  terms.forEach((term) => {
    ty = addWrappedText(doc, `•  ${term}`, margin, ty, termsW, 3.8);
    ty += 1.2;
  });

  await drawAuthorisedSignatory(
    doc,
    data.signatory,
    margin + contentWidth - sigW,
    y - 1,
    sigW
  );

  // 7. Multicolor Footer
  drawPremiumFooter(doc, pageWidth, pageHeight);

  return doc;
}

/* ============================================================
   DOWNLOAD
============================================================ */

export async function downloadPaymentReceiptPdf(data: PaymentReceiptData) {
  const doc = await generatePaymentReceiptPdf(data);
  const reference = data.paymentId || data.bookingNumber || "Booking";
  const filename = `Khatu-Rides-Payment-Receipt-${reference}.pdf`;
  doc.save(filename);
}