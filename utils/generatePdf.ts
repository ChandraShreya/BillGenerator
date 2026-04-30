
import jsPDF from "jspdf"
import html2canvas from "html2canvas"

export const generatePDF = async (elementId: string) => {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      alert("Invoice preview not found")
      return
    }

    
    await new Promise(resolve => setTimeout(resolve, 500))

    const canvas = await html2canvas(element, {
      scale: 2,
      logging: false,
      useCORS: true,
      allowTaint: true
    })
    const imgData = canvas.toDataURL("image/png")

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    })
    
    const imgWidth = 210
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    
    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
    pdf.save("invoice.pdf")
  } catch (error) {
    console.error("Error generating PDF:", error)
    alert("Error generating PDF")
  }
}