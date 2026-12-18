import GroviaLogo from './GroviaLogo.jsx'

export default function Sidebar({
  conversations,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  onClearAllChats,
  onNewChat,
  isMobileOpen,
  isDesktopCollapsed,
  onCloseMobile,
}) {
  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isMobileOpen ? 'sidebar-open' : ''} ${
          isDesktopCollapsed ? 'sidebar-collapsed' : ''
        }`}
        aria-label="Sidebar navigation"
      >
        <div className="sidebar-header">
          <GroviaLogo size={36} />
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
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
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="sidebar-actions">
          <button
            type="button"
            className="new-chat-btn"
            onClick={() => {
              onNewChat()
              onCloseMobile()
            }}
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
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            <span>New Chat</span>
          </button>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-header">
            <p className="sidebar-section-label">Recent Chats</p>
            {conversations.length > 0 && (
              <button
                type="button"
                className="sidebar-clear-btn"
                onClick={onClearAllChats}
                title="Clear all recent chats"
              >
                Clear
              </button>
            )}
          </div>

          {conversations.length === 0 ? (
            <div className="sidebar-empty-card">
              <p className="sidebar-empty">
                Start a conversation or pick a suggested prompt to see your
                chats here.
              </p>
            </div>
          ) : (
            <ul className="chat-history-list">
              {conversations.map((chat) => {
                const isActive = chat.id === activeChatId
                return (
                  <li key={chat.id} className="chat-history-row">
                    <button
                      type="button"
                      className={`chat-history-item ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        onSelectChat(chat.id)
                        onCloseMobile()
                      }}
                      title={chat.title}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      <span className="chat-history-title">{chat.title}</span>
                    </button>

                    <button
                      type="button"
                      className="chat-delete-btn"
                      onClick={() => onDeleteChat(chat.id)}
                      aria-label={`Delete chat: ${chat.title}`}
                      title="Delete chat"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-prototype-badge">
            <span className="status-dot" aria-hidden="true" />
            <div className="sidebar-badge-copy">
              <span className="sidebar-badge-title">Grovia Prototype</span>
              <span className="sidebar-badge-sub">Local sample responses</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
