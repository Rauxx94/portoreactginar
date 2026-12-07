import { useEffect, useState } from 'react'
import {
  CERTIFICATIONS,
  DEFAULT_EDUCATION,
  DEFAULT_PROFILE,
  SHOWCASE_PROJECTS,
  TECH_STACK,
  VOLUNTEER_GALLERY,
} from './portfolioData'

const STORAGE_KEY = 'portfolio_cms_data_v4'

export const INITIAL_PORTFOLIO_DATA = {
  profile: DEFAULT_PROFILE,
  education: DEFAULT_EDUCATION,
  projects: SHOWCASE_PROJECTS,
  techStack: TECH_STACK,
  volunteers: VOLUNTEER_GALLERY,
  certifications: CERTIFICATIONS,
}

function loadStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_PORTFOLIO_DATA
    const parsed = JSON.parse(raw)
    return {
      ...INITIAL_PORTFOLIO_DATA,
      ...parsed,
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
    }
  } catch {
    return INITIAL_PORTFOLIO_DATA
  }
}

export function usePortfolioData() {
  const [data, setData] = useState(loadStoredData)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage:', err)
    }
  }, [data])

  const resetToDefault = () => {
    localStorage.removeItem(STORAGE_KEY)
    setData(INITIAL_PORTFOLIO_DATA)
  }

  return { data, setData, resetToDefault }
}

/**
 * Resize and compress uploaded image file to DataURL so localStorage stays well under quota.
 */
export function compressImageToDataUrl(file, maxWidth = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Format gambar tidak valid.'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
