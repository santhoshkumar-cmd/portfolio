export default function TechIcon({ id }) {
  switch (id) {
    case 'python':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5C8.5 2.5 8.8 4 8.8 4v2.6h3.4v.8H6.5S3.5 7.1 3.5 11.2c0 4 2.6 3.9 2.6 3.9h1.6v-2c0-1.6 1.4-2.9 3-2.9h4.6c1.3 0 2.3-1 2.3-2.3V5.2S18 2.5 12 2.5Z"
            fill="#FF7A1A"
          />
          <circle cx="10.2" cy="4.6" r="0.8" fill="#171717" />
          <path
            d="M12 21.5c3.5 0 3.2-1.5 3.2-1.5v-2.6h-3.4v-.8h5.7s3 .3 3-3.8c0-4-2.6-3.9-2.6-3.9h-1.6v2c0 1.6-1.4 2.9-3 2.9H8.7c-1.3 0-2.3 1-2.3 2.3v2.7S6 21.5 12 21.5Z"
            fill="#FF963D"
          />
          <circle cx="13.8" cy="19.4" r="0.8" fill="#171717" />
        </svg>
      )
    case 'java':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10.2 3.2c1.2 1.3-.9 2.4-.2 3.8.5 1 1.8 1.5 1.1 2.9"
            stroke="#FF7A1A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M13.5 2.5c1.1 1.2-.8 2.2-.2 3.5.5.9 1.6 1.3 1 2.5"
            stroke="#FF963D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 12.2h9.2v2.9a4.6 4.6 0 0 1-9.2 0v-2.9Z"
            stroke="#F5F5F5"
            strokeWidth="1.7"
            fill="rgba(255, 122, 26, 0.22)"
          />
          <path d="M15.7 13h1.6a1.7 1.7 0 0 1 0 3.4h-1.6" stroke="#F5F5F5" strokeWidth="1.7" />
          <path d="M5.5 20.5h11.5" stroke="#FF963D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'cpp':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.4 20 7v10l-8 4.6L4 17V7l8-4.6Z"
            fill="rgba(255, 122, 26, 0.16)"
            stroke="#FF7A1A"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="7.8"
            fontWeight="700"
          >
            C++
          </text>
        </svg>
      )
    case 'html':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 3.5h15l-1.4 15.2L12 20.8l-6.1-2.1L4.5 3.5Z"
            fill="rgba(255, 122, 26, 0.2)"
            stroke="#FF7A1A"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 8h8l-.3 2.3H10.2l.2 2.2h5l-.5 4.2-2.9.9-2.9-.9-.2-2"
            stroke="#FF963D"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'css':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 3.5h15l-1.4 15.2L12 20.8l-6.1-2.1L4.5 3.5Z"
            fill="rgba(255, 150, 61, 0.18)"
            stroke="#FF963D"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 8h7.6l-.3 2.3H10.5l.2 2h4.6l-.4 4.2-2.9.9-2.9-.9-.2-2"
            stroke="#F5F5F5"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'javascript':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="4"
            fill="rgba(255, 150, 61, 0.18)"
            stroke="#FF963D"
            strokeWidth="1.7"
          />
          <text
            x="12.2"
            y="15.8"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9.5"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      )
    case 'n8n':
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.3" stroke="#FF7A1A" strokeWidth="1.8" fill="rgba(255, 122, 26, 0.22)" />
          <circle cx="12" cy="7" r="2.3" stroke="#FF963D" strokeWidth="1.8" fill="rgba(255, 150, 61, 0.22)" />
          <circle cx="12" cy="17" r="2.3" stroke="#F5F5F5" strokeWidth="1.8" fill="rgba(245, 245, 245, 0.14)" />
          <circle cx="18.5" cy="12" r="2.3" stroke="#FF7A1A" strokeWidth="1.8" fill="rgba(255, 122, 26, 0.22)" />
          <path d="M7.5 10.8 10 8.2M7.5 13.2 10 15.8M14 8.2l2.5 2.6M14 15.8l2.5-2.6" stroke="#A3A3A3" strokeWidth="1.5" />
        </svg>
      )
  }
}
