export default function GroviaLogo({ size = 34, showWordmark = true }) {
  return (
    <div className="grovia-logo">
      <span
        className="grovia-logo-mark"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg
          width={Math.round(size * 0.62)}
          height={Math.round(size * 0.62)}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.5 4.5C12.5 4.5 6.5 8.5 5.5 16.5C5.3 18.1 5.5 19.5 5.5 19.5C5.5 19.5 6.9 19.7 8.5 19.5C16.5 18.5 19.5 12.5 19.5 4.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 19.5C9.5 15.5 13 12 16 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="grovia-logo-text">
          <span className="grovia-brand-name">Grovia</span>
          <span className="grovia-brand-tag">Grocery AI</span>
        </span>
      )}
    </div>
  )
}
