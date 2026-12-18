import GroviaLogo from './GroviaLogo.jsx'

export default function ChatHeader({
  title,
  hasActiveChat,
  isSidebarCollapsed,
  onToggleDesktopSidebar,
  onOpenMobileSidebar,
  onNewChat,
}) {
  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <button
          type="button"
          className="header-icon-btn mobile-only"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          title="Open menu"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>

        <button
          type="button"
          className="header-icon-btn desktop-only"
          onClick={onToggleDesktopSidebar}
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isSidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M9 3v18" />
          </svg>
        </button>

        {isSidebarCollapsed && (
          <div className="desktop-only header-collapsed-brand">
            <GroviaLogo size={26} showWordmark />
          </div>
        )}

        <div className="mobile-only">
          <GroviaLogo size={28} showWordmark />
        </div>

        {hasActiveChat && (
          <div className="header-chat-title-wrap desktop-only">
            <span className="header-divider" aria-hidden="true" />
            <span className="header-chat-title" title={title}>
              {title}
            </span>
          </div>
        )}
      </div>

      <div className="chat-header-right">
        <span className="header-status-pill desktop-only">
          <span className="status-dot" aria-hidden="true" />
          <span>Fresh Assistant</span>
        </span>

        {hasActiveChat && (
          <button
            type="button"
            className="header-new-chat-btn"
            onClick={onNewChat}
            aria-label="Start new chat"
            title="Start a new chat"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            <span className="header-new-chat-label">New Chat</span>
          </button>
        )}
      </div>
    </header>
  )
}
