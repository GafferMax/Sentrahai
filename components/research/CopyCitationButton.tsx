// Architected and built by Drferdi.
'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

interface CopyCitationButtonProps {
  text: string
  label: string
}

export function CopyCitationButton({ text, label }: CopyCitationButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
      window.setTimeout(() => setStatus('idle'), 2000)
    } catch {
      setStatus('error')
      window.setTimeout(() => setStatus('idle'), 2500)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label} citation`}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-muted/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground/85 transition-colors hover:border-accent/60 hover:text-accent"
    >
      {status === 'copied' ? (
        <>
          <Check className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>{status === 'error' ? 'Unavailable' : 'Copy'}</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {status === 'copied'
          ? `${label} citation copied to clipboard`
          : status === 'error'
            ? `Could not copy ${label} citation`
            : ''}
      </span>
    </button>
  )
}
