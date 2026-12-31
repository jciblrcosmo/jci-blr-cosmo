'use client'

import { useEffect, useState } from 'react'

const DISMISS_KEY = 'cosmo-late-toast-dismissed'

function isDarkModeActive(): boolean {
  return document.documentElement.classList.contains('dark')
}

export function LateNightToast() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return
    } catch {
      return
    }

    if (isDarkModeActive()) return

    const istHour = Number(
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false,
      }).format(new Date())
    )

    const isLateNight = istHour >= 22 || istHour < 5
    if (!isLateNight) return

    const timer = setTimeout(() => {
      if (!isDarkModeActive()) {
        setVisible(true)
      }
    }, 1200)

    const observer = new MutationObserver(() => {
      if (isDarkModeActive()) {
        setVisible(false)
        try {
          sessionStorage.setItem(DISMISS_KEY, '1')
        } catch {
          // Ignore storage restrictions
        }
      }
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  if (!visible) return null

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1')
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false)
  }

  const enableDark = () => {
    document.documentElement.classList.add('dark')
    try {
      localStorage.setItem('cosmo-theme', 'dark')
    } catch {
      // Ignore storage restrictions
    }
    dismiss()
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-30 bg-cosmo-navy text-white rounded-2xl shadow-xl border border-white/15 p-3.5 sm:p-4 flex items-center justify-between gap-3 animate-fade-up"
    >
      <div className="text-xs leading-relaxed">
        <p className="font-semibold text-white">🌙 Up late, Jaycee?</p>
        <p className="text-slate-200 mt-0.5">
          Switch to dark mode for easier reading.
        </p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={enableDark}
          className="bg-cosmo-teal text-cosmo-navy text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-white transition cursor-pointer"
        >
          Dark Mode
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss notification"
          className="text-slate-300 hover:text-white text-sm leading-none p-1.5 rounded-full transition cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
