import { FiType, FiAlignCenter, FiAlignLeft, FiAlignRight } from 'react-icons/fi'

const TEXT_POSITIONS = [
  { key: 'top', label: 'Top', placeholder: 'TOP TEXT' },
  { key: 'middle', label: 'Middle', placeholder: 'MIDDLE TEXT' },
  { key: 'bottom', label: 'Bottom', placeholder: 'BOTTOM TEXT' },
]

export default function TextEditor({ texts, onChange, styles, onStyleChange }) {
  return (
    <div className="space-y-3">
      {TEXT_POSITIONS.map(({ key, label, placeholder }) => (
        <div key={key}>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">{label}</label>
            <div className="flex items-center gap-1">
              {['center', 'left', 'right'].map(align => (
                <button
                  key={align}
                  onClick={() => onStyleChange(key, 'align', align)}
                  className={`p-0.5 rounded transition ${
                    (styles?.[key]?.align || 'center') === align
                      ? 'text-portal-green bg-portal-green/10'
                      : 'text-gray-600 hover:text-gray-400'
                  }`}
                >
                  {align === 'center' ? <FiAlignCenter size={11} /> : align === 'left' ? <FiAlignLeft size={11} /> : <FiAlignRight size={11} />}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            value={texts?.[key] || ''}
            onChange={e => onChange(key, e.target.value)}
            placeholder={placeholder}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-gray-200 placeholder-gray-700 font-meme tracking-wider focus:outline-none focus:border-portal-green/40 transition uppercase"
            maxLength={200}
          />
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex items-center gap-1.5 flex-1">
              <input
                type="number"
                value={styles?.[key]?.fontSize || 48}
                onChange={e => onStyleChange(key, 'fontSize', Math.max(12, Math.min(120, Number(e.target.value))))}
                className="w-12 bg-white/5 border border-white/10 rounded-lg py-1 px-1.5 text-xs text-gray-300 font-mono text-center focus:outline-none focus:border-portal-green/40"
                min={12}
                max={120}
              />
              <span className="text-[9px] text-gray-700 font-mono">pt</span>
            </div>
            <input
              type="color"
              value={styles?.[key]?.color || '#FFFFFF'}
              onChange={e => onStyleChange(key, 'color', e.target.value)}
              className="w-6 h-6 rounded-lg cursor-pointer border border-white/10 bg-transparent"
            />
            <input
              type="color"
              value={styles?.[key]?.stroke || '#000000'}
              onChange={e => onStyleChange(key, 'stroke', e.target.value)}
              className="w-6 h-6 rounded-lg cursor-pointer border border-white/10 bg-transparent"
            />
            <span className="text-[9px] text-gray-700 font-mono">outline</span>
          </div>
        </div>
      ))}
    </div>
  )
}
