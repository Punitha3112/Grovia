import { useEffect, useRef, useState } from 'react'
import GroviaLogo from './GroviaLogo.jsx'

function renderInlineBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function isStandaloneBoldLine(line) {
  return /^\*\*[^*]+\*\*$/.test(line)
}

function FormattedContent({ content }) {
  const lines = content.split('\n')
  const blocks = []
  let listItems = []

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`list-${keyPrefix}`} className="message-list">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineBold(item)}</li>
          ))}
        </ul>,
      )
      listItems = []
    }
  }

  lines.forEach((line, index) => {
    const trimmed = line.trim()
    if (trimmed.startsWith('- ')) {
      listItems.push(trimmed.slice(2))
    } else {
      flushList(index)
      if (trimmed.length > 0) {
        if (isStandaloneBoldLine(trimmed)) {
          blocks.push(
            <h3 key={`h-${index}`} className="message-subheading">
              {trimmed.slice(2, -2)}
            </h3>,
          )
        } else {
          blocks.push(
            <p key={`p-${index}`} className="message-paragraph">
              {renderInlineBold(trimmed)}
            </p>,
          )
        }
      }
    }
  })

  flushList('end')

  return <div className="message-formatted">{blocks}</div>
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopy = async () => {
    if (!navigator.clipboard) return
    try {
      const plainText = message.content.replace(/\*\*/g, '')
      await navigator.clipboard.writeText(plainText)
      setCopied(true)
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false)
      }, 1800)
    } catch {
      // Clipboard write may be unavailable in restricted contexts
    }
  }

  return (
    <article
      className={`message-row ${isUser ? 'message-row-user' : 'message-row-assistant'}`}
      aria-label={isUser ? 'Your message' : 'Grovia response'}
    >
      {!isUser && (
        <div className="message-avatar" aria-hidden="true">
          <GroviaLogo size={34} showWordmark={false} />
        </div>
      )}

      <div className={`message-bubble ${isUser ? 'bubble-user' : 'bubble-assistant'}`}>
        {!isUser && (
          <div className="message-meta-row">
            <div className="message-sender-group">
              <span className="message-sender">Grovia</span>
              <span className="message-role-badge">Assistant</span>
            </div>

            <button
              type="button"
              className={`message-copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
              aria-label={copied ? 'Copied response' : 'Copy response'}
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        )}

        {isUser ? (
          <p className="message-paragraph">{message.content}</p>
        ) : (
          <FormattedContent content={message.content} />
        )}
      </div>
    </article>
  )
}
