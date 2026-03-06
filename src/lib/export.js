import jsPDF from 'jspdf'

export async function exportPNG(element, { scale = 2, transparent = false, filename = 'executive-card' } = {}) {
  const { default: html2canvas } = await import('html2canvas')
  await document.fonts.ready

  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    logging: false,
    backgroundColor: transparent ? null : '#FFFFFF',
    allowTaint: true,
  })

  return new Promise(resolve => {
    canvas.toBlob(blob => {
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = `${filename}.png`
      link.href = url
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      resolve(canvas.toDataURL('image/png'))
    }, 'image/png')
  })
}

export async function exportPDF(element, { orientation = 'portrait-a4', filename = 'executive-card', bleed = false } = {}) {
  const { default: html2canvas } = await import('html2canvas')
  await document.fonts.ready

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#FFFFFF',
  })

  const imgData = canvas.toDataURL('image/png')
  const isLandscape = orientation === 'landscape-a4'
  const is16x9 = orientation === '16:9'
  const isSquare = orientation === 'square'

  let pdfOrientation = 'p'
  let format = 'a4'

  if (isLandscape) {
    pdfOrientation = 'l'
    format = 'a4'
  } else if (is16x9) {
    pdfOrientation = 'l'
    format = [340, 191.25]
  } else if (isSquare) {
    format = [210, 210]
  }

  const bleedMM = bleed ? 3 : 0
  const pdf = new jsPDF({ orientation: pdfOrientation, unit: 'mm', format })
  const pw = pdf.internal.pageSize.getWidth()
  const ph = pdf.internal.pageSize.getHeight()

  pdf.addImage(imgData, 'PNG', -bleedMM, -bleedMM, pw + bleedMM * 2, ph + bleedMM * 2)
  pdf.save(`${filename}.pdf`)
}

export async function exportSVG(element, { filename = 'executive-card' } = {}) {
  // Fallback: export as high-res PNG with .svg extension hint
  const { default: html2canvas } = await import('html2canvas')
  await document.fonts.ready

  const canvas = await html2canvas(element, { scale: 3, useCORS: true, backgroundColor: '#FFFFFF' })
  const imgData = canvas.toDataURL('image/png')

  const link = document.createElement('a')
  link.download = `${filename}.png`
  link.href = imgData
  link.click()
}

export async function exportPPTX(element, { filename = 'executive-card' } = {}) {
  const { default: html2canvas } = await import('html2canvas')
  await document.fonts.ready

  const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#FFFFFF' })
  const imgData = canvas.toDataURL('image/png')

  try {
    const pptxgen = (await import('pptxgenjs')).default
    const prs = new pptxgen()
    prs.layout = 'LAYOUT_WIDE'
    const slide = prs.addSlide()
    slide.addImage({ data: imgData, x: 0, y: 0, w: '100%', h: '100%' })
    await prs.writeFile({ fileName: `${filename}.pptx` })
  } catch (err) {
    console.error('PPTX export error', err)
    throw err
  }
}

export async function copyToClipboard(element) {
  const { default: html2canvas } = await import('html2canvas')
  await document.fonts.ready

  const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#FFFFFF' })

  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ])
        resolve()
      } catch {
        // Fallback — download
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'executive-card.png'
        link.click()
        resolve()
      }
    }, 'image/png')
  })
}

export async function getPreviewDataURL(element) {
  const { default: html2canvas } = await import('html2canvas')
  try {
    const canvas = await html2canvas(element, { scale: 0.5, useCORS: true, backgroundColor: '#FFFFFF', logging: false })
    return canvas.toDataURL('image/png')
  } catch {
    return null
  }
}
