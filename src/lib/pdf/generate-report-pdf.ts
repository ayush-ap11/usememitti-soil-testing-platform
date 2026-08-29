import type { SoilReport } from "@/lib/mock/report-data";

/**
 * Loads jsPDF from bundle or dynamic CDN script if necessary
 */
async function loadJsPdfInstance(): Promise<any> {
  // 1. Try window.jspdf if loaded
  if (typeof window !== "undefined" && (window as any).jspdf?.jsPDF) {
    return (window as any).jspdf.jsPDF;
  }

  // 2. Try window.jspdf if loaded
  if (typeof window !== "undefined" && (window as any).jspdf?.jsPDF) {
    return (window as any).jspdf.jsPDF;
  }

  // 3. Dynamically inject lightweight jsPDF from CDN
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    await new Promise<void>((resolve, reject) => {
      const existing = document.getElementById("jspdf-script");
      if (existing) {
        existing.addEventListener("load", () => resolve());
        if ((window as any).jspdf?.jsPDF) return resolve();
      }
      const script = document.createElement("script");
      script.id = "jspdf-script";
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load jsPDF CDN"));
      document.head.appendChild(script);
    });

    if ((window as any).jspdf?.jsPDF) {
      return (window as any).jspdf.jsPDF;
    }
  }

  throw new Error("jsPDF unavailable");
}

export async function generateSoilReportPdf(report: SoilReport): Promise<void> {
  try {
    const JsPdfClass = await loadJsPdfInstance();

    const doc = new JsPdfClass({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - margin * 2;

    // --- 1. BRAND HEADER ---
    doc.setFillColor(34, 197, 94); // #22C55E Primary Green
    doc.rect(0, 0, pageWidth, 28, "F");

    // Brand title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("UsemeMitti", margin, 12);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("SOIL HEALTH & NUTRIENT ADVISORY CARD", margin, 18);
    doc.text("Govt. Certified Testing Protocol Reference", margin, 23);

    // Report ID & Date badge (Right aligned)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(`REPORT #${report.id}`, pageWidth - margin, 12, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(`Date: ${report.reportDate}`, pageWidth - margin, 18, { align: "right" });
    doc.text(`Lab Code: ${report.verificationCode}`, pageWidth - margin, 23, { align: "right" });

    // --- 2. FARMER & PLOT METADATA BOX ---
    let currentY = 34;
    doc.setFillColor(250, 249, 246); // #FAF9F6
    doc.setDrawColor(229, 228, 224); // #E5E4E0
    doc.roundedRect(margin, currentY, contentWidth, 24, 2, 2, "FD");

    doc.setTextColor(31, 41, 55); // #1F2937
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);

    // Column 1: Farmer info
    doc.text("FARMER DETAILS", margin + 4, currentY + 6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(report.farmerName, margin + 4, currentY + 12);
    doc.setFontSize(7.5);
    doc.setTextColor(107, 114, 128);
    doc.text(`${report.farmerVillage}, ${report.farmerDistrict} (${report.farmerState})`, margin + 4, currentY + 17);
    doc.text(`Ph: ${report.farmerPhone}`, margin + 4, currentY + 21);

    // Column 2: Plot info
    const col2X = margin + 65;
    doc.setTextColor(31, 41, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("PLOT & SAMPLE", col2X, currentY + 6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(report.plotName, col2X, currentY + 12);
    doc.setFontSize(7.5);
    doc.setTextColor(107, 114, 128);
    doc.text(`Size: ${report.plotSizeAcres} Acres`, col2X, currentY + 17);
    doc.text(`Package: ${report.packageName}`, col2X, currentY + 21);

    // Column 3: Overall Score
    const col3X = pageWidth - margin - 4;
    doc.setTextColor(31, 41, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("SOIL HEALTH INDEX", col3X, currentY + 6, { align: "right" });
    doc.setTextColor(22, 163, 74);
    doc.setFontSize(14);
    doc.text(`${report.overallScore}/100`, col3X, currentY + 14, { align: "right" });
    doc.setFontSize(7);
    doc.setTextColor(107, 114, 128);
    doc.text(report.overallRating, col3X, currentY + 20, { align: "right" });

    // --- 3. NUTRIENT STATUS TABLE ---
    currentY += 29;
    doc.setTextColor(31, 41, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("1. Soil Nutrient Analysis & Status", margin, currentY);

    currentY += 4;
    // Table Header
    doc.setFillColor(243, 241, 237);
    doc.rect(margin, currentY, contentWidth, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(55, 65, 81);
    doc.text("NUTRIENT / PARAMETER", margin + 4, currentY + 4.8);
    doc.text("TEST VALUE", margin + 55, currentY + 4.8);
    doc.text("IDEAL RANGE", margin + 85, currentY + 4.8);
    doc.text("STATUS", margin + 115, currentY + 4.8);
    doc.text("FARMER INTERPRETATION", margin + 138, currentY + 4.8);

    currentY += 7;
    doc.setFontSize(7.5);

    report.nutrients.forEach((nut, i) => {
      // Row alternating background
      if (i % 2 === 1) {
        doc.setFillColor(250, 249, 246);
        doc.rect(margin, currentY, contentWidth, 10, "F");
      }
      doc.setDrawColor(240, 238, 234);
      doc.line(margin, currentY + 10, pageWidth - margin, currentY + 10);

      // Name & Symbol
      doc.setFont("helvetica", "bold");
      doc.setTextColor(31, 41, 55);
      doc.text(`${nut.name} (${nut.symbol})`, margin + 4, currentY + 6);

      // Test Value
      doc.text(`${nut.value} ${nut.unit}`, margin + 55, currentY + 6);

      // Ideal Range
      doc.setFont("helvetica", "normal");
      doc.setTextColor(107, 114, 128);
      doc.text(`${nut.minNormal}-${nut.maxNormal} ${nut.unit}`, margin + 85, currentY + 6);

      // Status Pill
      if (nut.status === "LOW") {
        doc.setFillColor(254, 243, 199); // amber
        doc.setTextColor(217, 119, 6);
      } else if (nut.status === "OPTIMAL") {
        doc.setFillColor(220, 252, 231); // green
        doc.setTextColor(22, 163, 74);
      } else {
        doc.setFillColor(237, 233, 254); // purple
        doc.setTextColor(124, 58, 237);
      }
      doc.roundedRect(margin + 114, currentY + 2, 18, 5.5, 1, 1, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.5);
      doc.text(nut.status, margin + 123, currentY + 5.8, { align: "center" });

      // Interpretation (wrapped text)
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.5);
      doc.setTextColor(75, 85, 99);
      const splitText = doc.splitTextToSize(nut.interpretation, contentWidth - 138);
      doc.text(splitText, margin + 138, currentY + 4.5);

      currentY += 10;
    });

    // --- 4. FERTILIZER & SOIL ADVISORY SECTION ---
    currentY += 5;
    doc.setTextColor(31, 41, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("2. Fertilizer Prescription & Application Schedule", margin, currentY);

    currentY += 4;
    report.recommendations.forEach((rec, idx) => {
      // Box for recommendation
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(229, 228, 224);
      doc.roundedRect(margin, currentY, contentWidth, 16, 2, 2, "FD");

      // Left color indicator
      const leftColor = rec.category === "FERTILIZER" ? [34, 197, 94] : rec.category === "ORGANIC" ? [245, 158, 11] : [139, 92, 246];
      doc.setFillColor(leftColor[0], leftColor[1], leftColor[2]);
      doc.rect(margin, currentY, 2.5, 16, "F");

      // Title & category
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(31, 41, 55);
      doc.text(`${idx + 1}. ${rec.title}`, margin + 6, currentY + 5);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(22, 163, 74);
      doc.text(`Dosage: ${rec.dosage}`, margin + 6, currentY + 10);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(107, 114, 128);
      doc.text(`Timing: ${rec.timing}`, margin + 6, currentY + 14);

      // Benefit tag on right
      doc.setFontSize(6.5);
      doc.setTextColor(75, 85, 99);
      const benefitLines = doc.splitTextToSize(`Benefit: ${rec.benefits}`, 65);
      doc.text(benefitLines, pageWidth - margin - 4, currentY + 6, { align: "right" });

      currentY += 18;
    });

    // --- 5. FIELD VERIFICATION & CERTIFICATION FOOTER ---
    currentY = Math.max(currentY + 2, pageHeight - 34);
    doc.setFillColor(250, 249, 246);
    doc.setDrawColor(229, 228, 224);
    doc.roundedRect(margin, currentY, contentWidth, 24, 2, 2, "FD");

    // QR Code Placeholder text / square
    doc.setFillColor(255, 255, 255);
    doc.rect(margin + 4, currentY + 3, 18, 18, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6);
    doc.setTextColor(22, 163, 74);
    doc.text("VERIFIED", margin + 13, currentY + 11, { align: "center" });
    doc.setFontSize(5);
    doc.setTextColor(31, 41, 55);
    doc.text("SCAN QR", margin + 13, currentY + 16, { align: "center" });

    // Verification Text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(31, 41, 55);
    doc.text("Official Soil Health Certificate", margin + 26, currentY + 8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(107, 114, 128);
    doc.text(`Verification Code: ${report.verificationCode}`, margin + 26, currentY + 13);
    doc.text("Geotagged cores verified via UsemeMitti on-field digital probe protocol.", margin + 26, currentY + 17);

    // Signatory
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(31, 41, 55);
    doc.text(report.labScientist, pageWidth - margin - 6, currentY + 8, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(107, 114, 128);
    doc.text(report.labName, pageWidth - margin - 6, currentY + 13, { align: "right" });
    doc.text("Authorized Agronomist Signature", pageWidth - margin - 6, currentY + 17, { align: "right" });

    // Save File
    const fileName = `UsemeMitti_Soil_Report_${report.plotName.replace(/\s+/g, "_")}_${report.id}.pdf`;
    doc.save(fileName);
  } catch (error) {
    console.error("PDF generation error, triggering print fallback:", error);
    if (typeof window !== "undefined") {
      window.print();
    }
  }
}
