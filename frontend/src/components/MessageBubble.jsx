function toText(content) {
  if (typeof content === 'string') return content
  if (Array.isArray(content))
    return content.map((p) => (typeof p === 'string' ? p : p?.text ?? '')).join('')
  return ''
}

export default function MessageBubble({ role, content }) {
  return (
    <div className={`bubble bubble--${role}`}>
      <div className="bubble__content">{toText(content)}</div>
    </div>
  )
}