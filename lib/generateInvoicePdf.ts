// lib/generateInvoicePdf.ts
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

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
  redText: [185, 28, 28] as [number, number, number],
  redBg: [254, 226, 226] as [number, number, number],
};

// Helper for converting numbers to English words (Indian numbering system)
const convertNumberToWords = (num: number): string => {
  if (num <= 0) return "Zero Rupees Only";

  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen",
  ];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  const numToWords = (n: number): string => {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + a[n % 10] : "");
    if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " and " + numToWords(n % 100) : "");
    if (n < 100000) return numToWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 !== 0 ? " " + numToWords(n % 1000) : "");
    if (n < 10000000) return numToWords(Math.floor(n / 100000)) + " Lakh" + (n % 100000 !== 0 ? " " + numToWords(n % 100000) : "");
    return numToWords(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 !== 0 ? " " + numToWords(n % 10000000) : "");
  };

  return `${numToWords(Math.floor(num))} Rupees Only`;
};

function money(value: number) {
  return `Rs. ${Math.round(Number(value || 0)).toLocaleString("en-IN")}`;
}

function safe(value: unknown, fallback = "-") {
  const s = String(value ?? "").trim();
  return s || fallback;
}

function formatDate(value?: string) {
  if (!value) return "-";
  const raw = value.trim();
  if (raw.includes("-")) {
    const parts = raw.split("-");
    if (parts[0]?.length === 4) {
      const d = new Date(`${raw}T00:00:00`);
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
      }
    }
    return parts.reverse().join("/");
  }
  return raw;
}

async function loadImageAsset(
  url?: string
): Promise<{ dataUrl: string; aspect: number } | null> {
  if (!url || typeof window === "undefined") return null;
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
  receiptData: any,
  x: number,
  y: number,
  width: number
) {
  const signatory = receiptData?.signatory || {};
  const name = safe(signatory.signatoryName, "Authorised Signatory");
  const designation = safe(signatory.designation, `For ${COMPANY.name}`);
  const showDigitalSeal = signatory.showDigitalSeal ?? true;

  const [sigImg, sealImg] = await Promise.all([
    loadImageAsset(signatory.signatureImageUrl),
    loadImageAsset(signatory.sealImageUrl),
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
    doc.setFontSize(10);
    doc.text("Khatu Rides", sigAreaX + sigAreaW / 2, y + 13, {
      align: "center",
    });
  }

  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.5);
  doc.line(sigAreaX, y + 19.5, sigAreaX + sigAreaW, y + 19.5);

  doc.setTextColor(...COLORS.navy);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.text(name, sigAreaX + sigAreaW / 2, y + 24.5, { align: "center" });

  doc.setTextColor(...COLORS.textMuted);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.4);
  doc.text(designation, sigAreaX + sigAreaW / 2, y + 29.5, {
    align: "center",
  });
}

export const generateTravelInvoicePdf = async (receiptData: any) => {
  try {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 14;
    const contentWidth = pageWidth - margin * 2;

    // Financial Data (same logic)
    const totalGrossFare = Number(receiptData?.totalFare || receiptData?.amount || 1999);
    const advancePaid = Number(receiptData?.amount || 1);
    const discountUsed = Number(receiptData?.discountUsed || 0);
    const balanceDue = Math.max(0, totalGrossFare - advancePaid - discountUsed);
    const isPaid = balanceDue <= 0;

    // Cab assignment (same logic)
    const assignedCab = receiptData?.vehicleLabel || receiptData?.vehicle || "";
    const isCabAssigned =
      assignedCab && assignedCab !== "Currently cab not assigned" && assignedCab !== "N/A";
    const vehicleDisplay = isCabAssigned
      ? String(assignedCab).replace(/ \(.*\)/, "")
      : "Maruti Suzuki Ertiga";

    const formattedDate = formatDate(receiptData?.date || "07/09/2026");
    const invoiceCode = `KRLS${safe(receiptData?.invoiceId, "31206")}`;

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
    doc.setFontSize(18);
    doc.text("TAX INVOICE", pageWidth - margin, 17, { align: "right" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.orange);
    doc.text(`#${invoiceCode}`, pageWidth - margin, 23, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.textMuted);
    doc.text(
      `Date: ${formattedDate}  •  ${safe(receiptData?.time, "11:30")}`,
      pageWidth - margin,
      28.5,
      { align: "right" }
    );

    const statusLabel = isPaid ? "PAID" : "PARTIALLY PAID";
    doc.setFillColor(...(isPaid ? COLORS.greenBg : COLORS.redBg));
    doc.roundedRect(pageWidth - margin - 32, 31.5, 32, 6, 1.5, 1.5, "F");
    doc.setTextColor(...(isPaid ? COLORS.greenText : COLORS.redText));
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.text(statusLabel, pageWidth - margin - 16, 35.5, { align: "center" });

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

    // 3. Customer & Trip Cards
    const cardGap = 6;
    const cardW = (contentWidth - cardGap) / 2;
    const cardH = 40;

    const customerName = safe(receiptData?.customerName, "Customer");
    const customerPhone = safe(receiptData?.customerPhone, "-");
    const pickupLocation = safe(receiptData?.pickup, "-");
    const dropLocation = safe(receiptData?.drop, "-");
    const paymentMode = safe(receiptData?.paymentMode, "ADVANCE");

    // Left Card: Customer
    doc.setFillColor(...COLORS.bgLight);
    doc.setDrawColor(...COLORS.border);
    doc.roundedRect(margin, y, cardW, cardH, 2.5, 2.5, "FD");
    doc.setFillColor(...COLORS.navy);
    doc.rect(margin, y + 3, 1.2, 8, "F");

    doc.setTextColor(...COLORS.orange);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("BILLED TO (CUSTOMER)", margin + 5, y + 8);

    doc.setTextColor(...COLORS.textDark);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text(customerName, margin + 5, y + 15);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.text(`Mobile:  ${customerPhone}`, margin + 5, y + 21.5);
    doc.text(`Pickup:  ${pickupLocation}`, margin + 5, y + 27.5);
    doc.text(
      `Reporting:  ${safe(receiptData?.phone, formattedDate)} / ${safe(receiptData?.time, "11:30")}`,
      margin + 5,
      y + 33.5
    );

    // Right Card: Trip Details
    const rightX = margin + cardW + cardGap;
    doc.setFillColor(...COLORS.bgLight);
    doc.setDrawColor(...COLORS.border);
    doc.roundedRect(rightX, y, cardW, cardH, 2.5, 2.5, "FD");
    doc.setFillColor(...COLORS.orange);
    doc.rect(rightX, y + 3, 1.2, 8, "F");

    doc.setTextColor(...COLORS.orange);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("TRIP & CAB DETAILS", rightX + 5, y + 8);

    doc.setTextColor(...COLORS.textDark);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(`Drop:  ${dropLocation}`, rightX + 5, y + 15.5);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.text(`Vehicle:  ${vehicleDisplay}`, rightX + 5, y + 22);
    doc.text(`Cab Assignment:  ${vehicleDisplay}`, rightX + 5, y + 28);
    doc.text(`Payment Mode:  ${paymentMode}`, rightX + 5, y + 34);

    y += cardH + 7;

    // 4. Fare Summary Table (autoTable with refined navy + orange look)
    const tripMode =
      receiptData?.bookingType === "roundtrip" ? "Round Trip" : "One Way";

    const tableBody: any[] = [
      [
        `Contract Fixed Fare Booking Model (${tripMode})`,
        "Fixed",
        `${money(totalGrossFare)}.00`,
      ],
      ["State Toll Taxes & Border Entry Clearance Charges", "Included", "Included"],
      ["Night & Waiting Charges", "As per terms", "Included"],
    ];

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      theme: "grid",
      head: [["VEHICLE / SERVICE DESCRIPTION", "TYPE", "AMOUNT"]],
      headStyles: {
        fillColor: COLORS.navy,
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 7.8,
        cellPadding: 3.5,
      },
      styles: {
        fillColor: [255, 255, 255],
        textColor: COLORS.textDark,
        fontSize: 8.2,
        cellPadding: 3.5,
        lineColor: COLORS.border,
        lineWidth: 0.25,
      },
      alternateRowStyles: {
        fillColor: COLORS.bgStripe,
      },
      columnStyles: {
        0: { cellWidth: contentWidth - 62 },
        1: { cellWidth: 26, halign: "center", textColor: COLORS.textMuted },
        2: { cellWidth: 36, halign: "right", fontStyle: "bold", textColor: COLORS.navy },
      },
      body: tableBody,
    });

    const finalTableY = (doc as any).lastAutoTable?.finalY ?? y + 32;

    // 5. Amount in Words + Financial Summary Card
    const summaryY = finalTableY + 7;
    const summaryW = 84;
    const summaryX = pageWidth - margin - summaryW;
    const wordsW = contentWidth - summaryW - 6;

    // Left: Amount in Words + Net Payable
    doc.setFillColor(...COLORS.bgLight);
    doc.setDrawColor(...COLORS.borderStrong);
    doc.roundedRect(margin, summaryY, wordsW, 43.5, 2.5, 2.5, "FD");
    doc.setFillColor(...COLORS.orange);
    doc.rect(margin, summaryY + 3, 1.4, 10, "F");

    doc.setTextColor(...COLORS.orange);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text("AMOUNT IN WORDS (INR)", margin + 5, summaryY + 8.5);

    const wordsLines = doc.splitTextToSize(
      convertNumberToWords(totalGrossFare),
      wordsW - 10
    ) as string[];
    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.text(wordsLines, margin + 5, summaryY + 15.5);

    if (discountUsed > 0) {
      doc.setTextColor(...COLORS.textMuted);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.8);
      doc.text(`Discount Applied: ${money(discountUsed)}`, margin + 5, summaryY + 31);
    }

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.2);
    doc.text("Net Payable / Contract Value", margin + 5, summaryY + 39);

    // Right: Payment Summary Card
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...COLORS.borderStrong);
    doc.setLineWidth(0.45);
    doc.roundedRect(summaryX, summaryY, summaryW, 43.5, 3, 3, "FD");

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.text("Gross Fare", summaryX + 5.5, summaryY + 9.5);
    doc.setTextColor(...COLORS.textDark);
    doc.setFont("helvetica", "bold");
    doc.text(money(totalGrossFare), summaryX + summaryW - 5.5, summaryY + 9.5, {
      align: "right",
    });

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.text("Advance Paid", summaryX + 5.5, summaryY + 18);
    doc.setTextColor(...COLORS.greenText);
    doc.setFont("helvetica", "bold");
    doc.text(money(advancePaid), summaryX + summaryW - 5.5, summaryY + 18, {
      align: "right",
    });

    doc.setFillColor(...COLORS.bgOrangeTint);
    doc.roundedRect(summaryX + 3, summaryY + 24, summaryW - 6, 12, 2, 2, "F");

    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text("Balance Due", summaryX + 6, summaryY + 31.4);
    doc.setTextColor(...COLORS.orange);
    doc.setFontSize(11.2);
    doc.text(money(balanceDue), summaryX + summaryW - 6, summaryY + 31.4, {
      align: "right",
    });

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.text(
      "All amounts in Indian Rupees (INR)",
      summaryX + summaryW / 2,
      summaryY + 40.5,
      { align: "center" }
    );

    // 6. Terms & Authorised Signatory (Seal + Sign)
    const bottomBlockY = summaryY + 51;
    doc.setDrawColor(...COLORS.border);
    doc.line(margin, bottomBlockY, pageWidth - margin, bottomBlockY);

    const sigW = 74;
    const termsW = contentWidth - sigW - 8;
    let ty = bottomBlockY + 5.5;

    doc.setTextColor(...COLORS.navy);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("TERMS & IMPORTANT INFORMATION", margin, ty);
    ty += 4.8;

    doc.setTextColor(...COLORS.textMuted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);

    const terms = [
      "Computer-generated invoice valid for the mentioned trip manifest only.",
      "Toll tax, parking, state entry permit, or waiting charges follow booking terms.",
      `For support visit ${COMPANY.website} or call ${COMPANY.phone}.`,
    ];

    terms.forEach((term) => {
      const wrapped = doc.splitTextToSize(`•  ${term}`, termsW) as string[];
      doc.text(wrapped, margin, ty);
      ty += wrapped.length * 3.6 + 1.1;
    });

    await drawAuthorisedSignatory(
      doc,
      receiptData,
      pageWidth - margin - sigW,
      bottomBlockY + 4.5,
      sigW
    );

    // 7. Multicolor Footer
    drawPremiumFooter(doc, pageWidth, pageHeight);

    // Filename save (same logic)
    const cleanCustomerName = String(receiptData?.customerName || "Customer").replace(
      /[^a-zA-Z0-9]/g,
      "_"
    );
    const cleanInvoiceId = String(receiptData?.invoiceId || "KRLS").replace(
      /[^a-zA-Z0-9]/g,
      "_"
    );
    doc.save(`Khatu_Rides_Premium_Bill_${cleanCustomerName}_${cleanInvoiceId}.pdf`);
  } catch (err) {
    console.error("Error generating online travel invoice PDF:", err);
    alert("Error building premium canvas layout.");
  }
};