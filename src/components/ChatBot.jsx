import { useEffect, useRef, useState } from 'react'

const QUICK_REPLIES = ['Popular destinations?', 'How do I book a trip?', 'Cancellation policy', 'Talk to a human']

function getBotReply(text) {
  const q = text.toLowerCase()
  if (q.includes('destination') || q.includes('where')) {
    return 'Our most loved destinations right now are Santorini, Kyoto, Bali and the Maldives. Want me to open the Destinations page for you?'
  }
  if (q.includes('book') || q.includes('reserve')) {
    return 'You can book any package from its details page — just hit "Book Now" and follow the 4-step flow (dates, travelers, info, payment).'
  }
  if (q.includes('price') || q.includes('cost') || q.includes('budget')) {
    return 'Packages start from $640 for a 5-day trip. You can filter by budget on the Destinations page to match your range.'
  }
  if (q.includes('cancel') || q.includes('refund')) {
    return 'Most packages offer free cancellation up to 7 days before departure. Full terms are shown at checkout before you confirm.'
  }
  if (q.includes('human') || q.includes('agent') || q.includes('support')) {
    return 'Sure — I\u2019ve flagged this for our travel team. You can also reach us directly via WhatsApp using the green button, or through the Contact page.'
  }
  if (q.includes('hotel')) {
    return 'We\u2019ve got hand-picked hotels from boutique riads to overwater villas — check the Hotels page to filter by stars and price.'
  }
  if (q.includes('flight')) {
    return 'You can search flights on the Flights page and pair them with any tour package.'
  }
  return 'Got it! I\u2019ll do my best to help — you can also browse Destinations, Packages, or Hotels, or ask me something more specific about your trip.'
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi, I\u2019m the Tripster AI Assistant ✈️ Ask me about destinations, bookings, prices, or anything trip-related!' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [messages, typing, open])

  const pushUserMessage = (text) => {
    if (!text.trim()) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: getBotReply(text) }])
      setTyping(false)
    }, 750)
  }

  const send = (e) => {
    e.preventDefault()
    pushUserMessage(input)
  }

  return (
    <div className="ai-chatbot">
      {open && (
        <div className="chatbot-window card">
          <div className="chatbot-head">
            <div className="chatbot-head-info">
              <span className="chatbot-avatar">🧳</span>
              <div>
                <strong>Tripster AI Assistant</strong>
                <span className="chatbot-status"><i /> Online</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>

          <div className="chatbot-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-msg ${m.from}`}>{m.text}</div>
            ))}
            {typing && (
              <div className="chatbot-msg bot typing"><span /><span /><span /></div>
            )}
          </div>

          <div className="chatbot-quick">
            {QUICK_REPLIES.map((q) => (
              <button key={q} onClick={() => pushUserMessage(q)}>{q}</button>
            ))}
          </div>

          <form onSubmit={send} className="chatbot-input">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your trip..." />
            <button type="submit" aria-label="Send">➤</button>
          </form>
        </div>
      )}

      <button className="chatbot-fab" onClick={() => setOpen((o) => !o)} aria-label="Open AI chat assistant">
        {open ? '✕' : '🤖'}
      </button>

      <style>{`
        .ai-chatbot { position: fixed; bottom: 26px; right: 26px; z-index: 160; }
        .chatbot-fab {
          width: 58px; height: 58px; border-radius: 50%;
          background: var(--coral-500); color: #fff; border: none; font-size: 24px;
          box-shadow: var(--shadow-pop);
          transition: transform .2s ease;
        }
        .chatbot-fab:hover { transform: translateY(-3px) scale(1.04); }
        .chatbot-window {
          position: absolute; bottom: 72px; right: 0; width: 320px; max-width: calc(100vw - 40px);
          display: flex; flex-direction: column; overflow: hidden;
        }
        .chatbot-head {
          background: var(--teal-900); color: #fff; padding: 14px 16px;
          display: flex; justify-content: space-between; align-items: center;
        }
        .chatbot-head-info { display: flex; align-items: center; gap: 10px; }
        .chatbot-avatar {
          width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,0.15);
          display: flex; align-items: center; justify-content: center; font-size: 16px;
        }
        .chatbot-head-info strong { display: block; font-size: 13.5px; }
        .chatbot-status { font-size: 11px; color: rgba(255,255,255,0.7); display: flex; align-items: center; gap: 5px; }
        .chatbot-status i { width: 6px; height: 6px; border-radius: 50%; background: #6be59a; display: inline-block; }
        .chatbot-head button { background: none; border: none; color: #fff; font-size: 13px; }
        .chatbot-body {
          padding: 14px; height: 280px; overflow-y: auto; background: var(--bg-alt);
          display: flex; flex-direction: column; gap: 10px;
        }
        .chatbot-msg { padding: 10px 13px; border-radius: 14px; font-size: 13px; max-width: 85%; line-height: 1.45; }
        .chatbot-msg.bot { background: var(--surface); align-self: flex-start; border: 1px solid var(--line); }
        .chatbot-msg.user { background: var(--coral-500); color: #fff; align-self: flex-end; }
        .chatbot-msg.typing { display: flex; gap: 4px; align-items: center; padding: 12px 14px; }
        .chatbot-msg.typing span { width: 6px; height: 6px; border-radius: 50%; background: var(--text-muted); animation: chatbotBlink 1.2s infinite ease-in-out; }
        .chatbot-msg.typing span:nth-child(2) { animation-delay: .2s; }
        .chatbot-msg.typing span:nth-child(3) { animation-delay: .4s; }
        @keyframes chatbotBlink { 0%, 80%, 100% { opacity: .3; } 40% { opacity: 1; } }
        .chatbot-quick { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 12px; background: var(--bg-alt); border-top: 1px solid var(--line); }
        .chatbot-quick button {
          font-size: 11.5px; padding: 6px 10px; border-radius: 999px; border: 1px solid var(--line);
          background: var(--surface); color: var(--text-muted); font-weight: 600;
        }
        .chatbot-quick button:hover { border-color: var(--coral-500); color: var(--coral-600); }
        .chatbot-input { display: flex; border-top: 1px solid var(--line); }
        .chatbot-input input { flex: 1; border: none; padding: 12px 14px; font-size: 13px; background: var(--surface); color: var(--text); }
        .chatbot-input input:focus { outline: none; }
        .chatbot-input button { background: none; border: none; color: var(--coral-500); font-size: 16px; padding: 0 14px; }

        @media (max-width: 480px) {
          .ai-chatbot { right: 16px; bottom: 16px; }
          .chatbot-window { right: -10px; width: calc(100vw - 32px); }
        }
      `}</style>
    </div>
  )
}
