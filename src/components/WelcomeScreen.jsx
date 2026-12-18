import GroviaLogo from './GroviaLogo.jsx'
import { SUGGESTED_QUESTIONS } from '../data/sampleResponses.js'

function SuggestionIcon({ id }) {
  if (id === 'weekly-groceries') {
    return (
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
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    )
  }

  if (id === 'budget-1000') {
    return (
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
        <path d="M6 3h12" />
        <path d="M6 8h12" />
        <path d="m6 13 8.5 8" />
        <path d="M6 13h3a4 4 0 0 0 0-8" />
      </svg>
    )
  }

  if (id === 'biryani-ingredients') {
    return (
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
        <path d="M3 12h18" />
        <path d="M5 12v4a6 6 0 0 0 6 6h2a6 6 0 0 0 6-6v-4" />
        <path d="M9 5c0 1.5-1.5 2-1.5 3.5" />
        <path d="M12 4c0 1.5-1.5 2-1.5 3.5" />
        <path d="M15 5c0 1.5-1.5 2-1.5 3.5" />
      </svg>
    )
  }

  return (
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
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

export default function WelcomeScreen({ onSelectSuggestion }) {
  return (
    <section className="welcome-screen" aria-labelledby="welcome-heading">
      <div className="welcome-hero">
        <div className="welcome-badge">
          <GroviaLogo size={48} showWordmark={false} />
        </div>

        <span className="welcome-pill">Smart Grocery Planning</span>

        <h1 id="welcome-heading" className="welcome-title">
          Your Smart Grocery Assistant
        </h1>

        <p className="welcome-description">
          Grovia helps you plan weekly grocery lists, stay within budget, find
          exact recipe ingredients, and discover fresh, healthy meal options in
          seconds.
        </p>
      </div>

      <div className="suggestions-wrapper">
        <p className="suggestions-label">Suggested Questions</p>
        <div className="suggestions-grid">
          {SUGGESTED_QUESTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="suggestion-card"
              onClick={() => onSelectSuggestion(item.prompt)}
            >
              <div className="suggestion-card-top">
                <span className="suggestion-icon-badge" aria-hidden="true">
                  <SuggestionIcon id={item.id} />
                </span>
                <span className="suggestion-category">{item.title}</span>
                <svg
                  className="suggestion-arrow"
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
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
              <span className="suggestion-prompt">{item.prompt}</span>
              <span className="suggestion-subtitle">{item.subtitle}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
