import { useEffect, useRef } from 'react'
import GroviaLogo from './GroviaLogo.jsx'
import MessageBubble from './MessageBubble.jsx'

export default function ChatMessages({ messages, isTyping }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  return (
    <div className="chat-messages" role="log" aria-live="polite">
      <div className="chat-messages-inner">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isTyping && (
          <div className="message-row message-row-assistant" aria-label="Grovia is typing">
            <div className="message-avatar" aria-hidden="true">
              <GroviaLogo size={32} showWordmark={false} />
            </div>
            <div className="message-bubble bubble-assistant bubble-typing">
              <span className="message-sender">Grovia</span>
              <div className="typing-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
