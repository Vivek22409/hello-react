import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AArrowDown, AArrowUp, Check, Copy, Shuffle, Square, Volume2 } from 'lucide-react'
import FavoriteButton from './FavoriteButton.jsx'
import { randomVerse } from '../data/collections.js'
import { copyText } from '../copyText.js'

const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

// Row of small actions under a verse: save, copy, listen, text size, surprise me.
export default function VerseTools({ quote, textSize }) {
  const navigate = useNavigate()
  const [copied, setCopied] = useState('idle')
  const [speaking, setSpeaking] = useState(false)

  // Stop reading aloud when leaving the verse (or moving to another one).
  useEffect(() => {
    return () => {
      if (canSpeak) window.speechSynthesis.cancel()
      setSpeaking(false)
    }
  }, [quote.slug])

  // 'idle' | 'copied' | 'failed'
  const copy = async () => {
    const ok = await copyText(`“${quote.text}”\n— ${quote.author}, ${quote.source}`)
    setCopied(ok ? 'copied' : 'failed')
    setTimeout(() => setCopied('idle'), 2000)
  }

  const listen = () => {
    const synth = window.speechSynthesis
    if (speaking) {
      synth.cancel()
      setSpeaking(false)
      return
    }
    const say = new SpeechSynthesisUtterance(`${quote.text} From ${quote.author}.`)
    // Prefer an Indian English voice when the device has one.
    const voice = synth.getVoices().find((v) => v.lang === 'en-IN') || synth.getVoices().find((v) => v.lang.startsWith('en'))
    if (voice) say.voice = voice
    say.rate = 0.9
    say.onend = () => setSpeaking(false)
    say.onerror = () => setSpeaking(false)
    synth.cancel()
    synth.speak(say)
    setSpeaking(true)
  }

  return (
    <div className="verse-tools" role="toolbar" aria-label="Verse actions">
      <FavoriteButton slug={quote.slug} />

      <button type="button" className="tool-button" onClick={copy}>
        {copied === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">
          {copied === 'copied' ? 'Copied' : copied === 'failed' ? 'Couldn’t copy' : 'Copy'}
        </span>
      </button>

      {canSpeak && (
        <button type="button" className={`tool-button${speaking ? ' is-saved' : ''}`} aria-pressed={speaking} onClick={listen}>
          {speaking ? <Square size={14} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
          <span>{speaking ? 'Stop' : 'Listen'}</span>
        </button>
      )}

      <span className="tool-group" role="group" aria-label="Text size">
        <button
          type="button"
          className="tool-button icon-only"
          aria-label="Smaller text"
          title="Smaller text"
          disabled={!textSize.canShrink}
          onClick={textSize.shrink}
        >
          <AArrowDown size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="tool-button icon-only"
          aria-label="Bigger text"
          title="Bigger text"
          disabled={!textSize.canGrow}
          onClick={textSize.grow}
        >
          <AArrowUp size={18} aria-hidden="true" />
        </button>
      </span>

      <button type="button" className="tool-button" onClick={() => navigate(`/quote/${randomVerse(quote.slug).slug}`)}>
        <Shuffle size={16} aria-hidden="true" />
        <span>Surprise me</span>
      </button>
    </div>
  )
}
