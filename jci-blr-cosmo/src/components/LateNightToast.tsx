'use client'

import { useEffect, useState } from 'react'

export function LateNightToast() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('cosmo-late-toast-dismissed')) return

    const istHour = Number(
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false,
      }).format(new Date())
    )

    if (istHour >= 22 || istHour < 5) {
      const timer = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  if (!visible) return null

  const dismiss = () => {
    sessionStorage.setItem('cosmo-late-toast-dismissed', '1')
    setVisible(false)
  }

  const enableDark = () => {
    document.documentElement.classList.add('dark')
    localStorage.setItem('cosmo-theme', 'dark')
    dismiss()
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-xs z-50 bg-cosmo-navy text-white rounded-2xl shadow-xl border border-white/10 p-4 flex items-center justify-between gap-3 animate-fade-up">
      <div className="text-xs leading-snug">
        <p className="font-bold">🌙 Up late, Jaycee?</p>
        <p className="text-white/75 mt-0.5">Switch to dark mode for easier reading.</p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={enableDark}
          className="bg-cosmo-teal text-white text-[11px] font-semibold px-3 py-1.5 rounded-full hover:opacity-90 transition"
        >
          Dark Mode
        </button>
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="text-white/60 hover:text-white text-sm px-1"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
