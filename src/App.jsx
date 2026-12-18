import { useEffect, useRef, useState } from 'react'
import ChatHeader from './components/ChatHeader.jsx'
import ChatInput from './components/ChatInput.jsx'
import ChatMessages from './components/ChatMessages.jsx'
import Sidebar from './components/Sidebar.jsx'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import { getSampleResponse } from './data/sampleResponses.js'
import './App.css'

function createChatTitle(text) {
  const cleaned = text.trim().replace(/\s+/g, ' ')
  return cleaned.length > 36 ? `${cleaned.slice(0, 36)}...` : cleaned
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function App() {
  const [conversations, setConversations] = useState([])
  const [activeChatId, setActiveChatId] = useState(null)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState(false)
  const replyTimeoutRef = useRef(null)

  const activeChat = conversations.find((chat) => chat.id === activeChatId) ?? null

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) {
        clearTimeout(replyTimeoutRef.current)
      }
    }
  }, [])

  const clearPendingReply = () => {
    if (replyTimeoutRef.current) {
      clearTimeout(replyTimeoutRef.current)
      replyTimeoutRef.current = null
    }
    setIsTyping(false)
  }

  const handleNewChat = () => {
    clearPendingReply()
    setActiveChatId(null)
    setInputValue('')
  }

  const handleSelectChat = (chatId) => {
    if (chatId === activeChatId) return
    clearPendingReply()
    setActiveChatId(chatId)
    setInputValue('')
  }

  const handleDeleteChat = (chatId) => {
    if (chatId === activeChatId) {
      clearPendingReply()
      setActiveChatId(null)
    }
    setConversations((prev) => prev.filter((chat) => chat.id !== chatId))
  }

  const handleClearAllChats = () => {
    clearPendingReply()
    setActiveChatId(null)
    setConversations([])
  }

  const sendMessage = (rawText) => {
    const trimmed = rawText.trim()
    if (!trimmed || isTyping) return

    const userMessage = {
      id: createId('msg'),
      role: 'user',
      content: trimmed,
    }

    let targetChatId = activeChatId

    if (!targetChatId) {
      targetChatId = createId('chat')
      const newChat = {
        id: targetChatId,
        title: createChatTitle(trimmed),
        messages: [userMessage],
      }
      setConversations((prev) => [newChat, ...prev])
      setActiveChatId(targetChatId)
    } else {
      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === targetChatId
            ? { ...chat, messages: [...chat.messages, userMessage] }
            : chat,
        ),
      )
    }

    setInputValue('')
    setIsTyping(true)

    replyTimeoutRef.current = setTimeout(() => {
      const assistantMessage = {
        id: createId('msg'),
        role: 'assistant',
        content: getSampleResponse(trimmed),
      }

      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === targetChatId
            ? { ...chat, messages: [...chat.messages, assistantMessage] }
            : chat,
        ),
      )
      setIsTyping(false)
      replyTimeoutRef.current = null
    }, 320)
  }

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onClearAllChats={handleClearAllChats}
        onNewChat={handleNewChat}
        isMobileOpen={isMobileSidebarOpen}
        isDesktopCollapsed={isDesktopSidebarCollapsed}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="main-workspace">
        <ChatHeader
          title={activeChat?.title ?? ''}
          hasActiveChat={Boolean(activeChat)}
          isSidebarCollapsed={isDesktopSidebarCollapsed}
          onToggleDesktopSidebar={() =>
            setIsDesktopSidebarCollapsed((prev) => !prev)
          }
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onNewChat={handleNewChat}
        />

        <main className="chat-main">
          {!activeChat ? (
            <div className="welcome-scroll">
              <WelcomeScreen onSelectSuggestion={sendMessage} />
            </div>
          ) : (
            <ChatMessages
              messages={activeChat.messages}
              isTyping={isTyping}
            />
          )}

          <ChatInput
            value={inputValue}
            onChange={setInputValue}
            onSubmit={() => sendMessage(inputValue)}
            disabled={isTyping}
          />
        </main>
      </div>
    </div>
  )
}
