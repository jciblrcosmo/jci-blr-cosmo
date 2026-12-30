'use client'

import { useRef, useState } from 'react'

type CopyableContactProps = {
  value: string
  copyText?: string
  label?: string
  variant?: 'card' | 'row'
}

export function CopyableContact({
  value,
  copyText,
  label,
  variant = 'row',
}: CopyableContactProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleCopy = async () => {
    const textToCopy = copyText ?? value
    try {
      await navigator.clipboard.writeText(textToCopy)
    } catch {
      // Fallback for older browsers / non-HTTPS contexts
      const input = document.createElement('input')
      input.value = textToCopy
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }

    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      {variant === 'card' ? (
        <button
          type="button"
          onClick={handleCopy}
          title={`Click to copy ${label || value}`}
          className="btn-haptic w-full text-left border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-cosmo-teal hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition cursor-pointer group"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-cosmo-navy dark:text-white">
              {label || 'Email'}
            </p>
            <span className="text-[11px] font-semibold text-cosmo-teal opacity-70 group-hover:opacity-100 transition">
              {copied ? 'Copied!' : 'Tap to copy'}
            </span>
          </div>
          <p className="mt-1 text-sm sm:text-base text-slate-700 dark:text-slate-300 break-all">
            {value}
          </p>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleCopy}
          title={`Click to copy ${value}`}
          className="btn-haptic w-full flex items-center justify-between gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 hover:text-cosmo-teal transition cursor-pointer py-1 group"
        >
          {label ? (
            <span className="text-xs font-bold uppercase tracking-wider text-cosmo-navy dark:text-white">
              {label}
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-2">
            <span>{value}</span>
            <span className="text-[11px] font-semibold text-cosmo-teal opacity-0 group-hover:opacity-100 transition">
              {copied ? '✓' : 'Copy'}
            </span>
          </span>
        </button>
      )}

      {copied && (
        <div
          role="status"
          className="animate-toast-pop fixed bottom-6 left-1/2 z-[10000] whitespace-nowrap rounded-full bg-cosmo-navy px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg border border-cosmo-teal/40"
        >
          Copied {value}
        </div>
      )}
    </>
  )
}
