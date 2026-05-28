const items = Array(8).fill(null).flatMap(() => [
  { type: 'brand', text: 'N7' },
  { type: 'text', text: 'Say 👋 to the new way of banking' },
  { type: 'brand', text: 'CB7' },
  { type: 'text', text: 'Say 👋 to the new way of banking' },
])

export default function Marquee() {
  return (
    <div className="border-t border-b border-white/07 py-4 overflow-hidden bg-[#0a0a1a]">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-6 text-[#8892a4] text-sm font-semibold font-display">
            {item.type === 'brand' && <span className="text-[#f0c000] text-xs">✦</span>}
            {item.text}
            {item.type === 'brand' && <span className="text-[#f0c000] text-xs">✦</span>}
          </span>
        ))}
      </div>
    </div>
  )
}
