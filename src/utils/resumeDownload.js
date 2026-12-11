import { portfolioConfig } from '../config/portfolioConfig'

/**
 * Checks whether the configured resume PDF actually exists as a PDF asset
 * (avoiding Vite SPA HTML fallbacks) and triggers download when present.
 */
export async function attemptResumeDownload() {
  const { filePath, downloadFileName, expectedLocationLabel } = portfolioConfig.resume

  try {
    const response = await fetch(filePath, { method: 'HEAD', cache: 'no-store' })
    const contentType = (response.headers.get('content-type') || '').toLowerCase()

    if (!response.ok || !contentType.includes('application/pdf')) {
      return {
        ok: false,
        reason: 'missing',
        message: `Resume PDF is not uploaded yet. Place your PDF file at "${expectedLocationLabel}" to enable direct downloads.`,
      }
    }

    const link = document.createElement('a')
    link.href = filePath
    link.download = downloadFileName
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    link.remove()

    return {
      ok: true,
      message: `Downloading ${downloadFileName}...`,
    }
  } catch {
    return {
      ok: false,
      reason: 'error',
      message: `Unable to verify resume file at "${expectedLocationLabel}". Make sure the dev server is running and the PDF is placed in that folder.`,
    }
  }
}
