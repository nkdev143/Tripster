export default function WhatsAppButton() {
  const phone = '923150523361'
  const message = encodeURIComponent('Hi Tripster! I have a question about a trip.')
  const href = `https://wa.me/${phone}?text=${message}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path
          fill="#fff"
          d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.25.62 4.36 1.7 6.17L4 29l7.98-2.1a11.94 11.94 0 0 0 4.04.7C22.64 27.6 28 22.2 28 15.6 28 8.98 22.64 3 16.02 3zm0 21.7c-1.35 0-2.66-.35-3.82-1.02l-.27-.16-4.73 1.24 1.26-4.6-.18-.28a9.6 9.6 0 0 1-1.48-5.16c0-5.32 4.33-9.65 9.65-9.65 5.32 0 9.65 4.33 9.65 9.65 0 5.32-4.33 9.65-9.65 9.65z"
        />
        <path
          fill="#fff"
          d="M21.2 18.03c-.28-.14-1.66-.82-1.92-.91-.26-.1-.44-.14-.63.14-.19.28-.72.91-.88 1.1-.16.19-.32.21-.6.07-.28-.14-1.18-.44-2.24-1.4-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.5-.07-.14-.63-1.53-.87-2.1-.23-.55-.46-.48-.63-.49h-.54c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.42 0 1.43 1.02 2.82 1.17 3.01.14.19 2 3.06 4.86 4.29.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.66-.68 1.9-1.34.23-.66.23-1.22.16-1.34-.07-.12-.26-.19-.54-.33z"
        />
      </svg>

      <style>{`
        .whatsapp-fab {
          position: fixed; bottom: 26px; left: 26px; z-index: 160;
          width: 58px; height: 58px; border-radius: 50%;
          background: #25d366;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 12px 28px rgba(37, 211, 102, 0.45);
          transition: transform .2s ease;
        }
        .whatsapp-fab:hover { transform: translateY(-3px) scale(1.05); }
        .whatsapp-fab::after {
          content: '';
          position: absolute; inset: 0; border-radius: 50%;
          border: 2px solid rgba(37, 211, 102, 0.5);
          animation: whatsappPulse 2.2s infinite ease-out;
        }
        @keyframes whatsappPulse {
          0% { transform: scale(1); opacity: .8; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @media (max-width: 480px) {
          .whatsapp-fab { left: 16px; bottom: 16px; width: 52px; height: 52px; }
        }
      `}</style>
    </a>
  )
}
