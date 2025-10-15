import React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function PDFGenerator({ formData, goBack }) {
  function generatePDF() {
    const doc = new jsPDF("p", "pt", "a4");

  
    const mainBg = "#f6f8fc";      
    const accentBg = "#e0e7ff";    
    const sectionBg = "#d4f3ef";   
    const accentText = "#3d2ea7";  
    const headingText = "#212121"; 
    const bodyText = "#444444";    

    
    doc.setFillColor(mainBg);
    doc.rect(0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), "F");

    
    doc.setFillColor(accentBg);
    doc.roundedRect(30, 30, doc.internal.pageSize.getWidth() - 60, 60, 15, 15, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(26);
    doc.setTextColor(accentText);
    doc.text(`Trip Itinerary`, 45, 70);

    doc.setFillColor(sectionBg);
    doc.roundedRect(30, 110, doc.internal.pageSize.getWidth() - 60, 68, 12, 12, "F");
    doc.setFontSize(15);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(headingText);
    doc.text(`Hello, ${formData.name || "Guest"}!`, 45, 135);

    doc.setFontSize(12);
    doc.setTextColor(bodyText);
    doc.text(
      `From: ${formData.departureCity}   |   To: ${formData.destination}   |   Depart: ${formData.departureDate}   |   Arrive: ${formData.arrivalDate}`,
      45,
      154
    );
    doc.text(`Number of Travelers: ${formData.travelers}`, 45, 172);

    
    let yPos = 205;
    formData.activities.forEach((a, idx) => {
      
      doc.setFillColor(idx % 2 === 0 ? accentBg : sectionBg);
      doc.roundedRect(30, yPos - 12, doc.internal.pageSize.getWidth() - 60, 76, 9, 9, "F");

      doc.setFontSize(14);
      doc.setTextColor(accentText);
      doc.setFont("helvetica", "bold");
      doc.text(`Day ${idx + 1}: ${a.day}`, 45, yPos);

      doc.setFontSize(12);
      doc.setTextColor(bodyText);
      doc.setFont("helvetica", "normal");
      doc.text(`Morning:`, 60, yPos + 20);
      doc.text(a.morning, 130, yPos + 20);

      doc.text(`Afternoon:`, 60, yPos + 38);
      doc.text(a.afternoon, 130, yPos + 38);

      doc.text(`Evening:`, 60, yPos + 56);
      doc.text(a.evening, 130, yPos + 56);

      yPos += 92;
    });

    
    doc.setFontSize(11);
    doc.setTextColor(accentText);
    doc.text("Thank you for using the itinerary generator! Have a wonderful trip.", 42, yPos + 25);

    doc.save("itinerary.pdf");
  }

  return (
    <div className="pdf-section">
      <button className="generate-btn" onClick={generatePDF}>
        Generate PDF
      </button>
      <button className="back-btn" onClick={goBack}>
        Back to Form
      </button>
    </div>
  );
}
