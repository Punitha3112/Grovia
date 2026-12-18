import { useRef } from 'react'

export default function ChatInput({ value, onChange, onSubmit, disabled }) {
  const textareaRef = useRef(null)
  const canSend = Boolean(value.trim()) && !disabled

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      if (canSend) {
        onSubmit()
        if (textareaRef.current) {
          textareaRef.current.style.height = 'auto'
        }
      }
    }
  }

  const handleInputChange = (event) => {
    onChange(event.target.value)
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = `${Math.min(el.scrollHeight, 148)}px`
    }
  }

  const handleFormSubmit = (event) => {
    event.preventDefault()
    if (!canSend) return
    onSubmit()
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  return (
    <div className="chat-input-container">
      <form className="chat-input-form" onSubmit={handleFormSubmit}>
        <label htmlFor="grovia-chat-input" className="sr-only">
          Ask Grovia a grocery question
        </label>
        <textarea
          id="grovia-chat-input"
          ref={textareaRef}
          className="chat-textarea"
          rows={1}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask Grovia for grocery lists, recipes, or budget plans..."
          disabled={disabled}
        />

        <div className="chat-input-actions">
          <span className="input-shortcut-hint desktop-only" aria-hidden="true">
            Enter ↵
          </span>
          <button
            type="submit"
            className="send-button"
            disabled={!canSend}
            aria-label="Send message"
            title="Send message"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </button>
        </div>
      </form>
      <p className="chat-disclaimer">
        Grovia UI prototype • Sample responses are displayed locally without an AI API.
      </p>
    </div>
  )
}
