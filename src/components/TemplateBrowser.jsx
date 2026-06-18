import { useState, useRef, useEffect } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'

function Thumbnail({ template, selected, onSelect }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <button
      onClick={() => onSelect(template)}
      className={`relative w-full aspect-square rounded-xl overflow-hidden border-2 transition-all ${
        selected?.id === template.id
          ? 'border-portal-green shadow-lg shadow-portal-green/20 scale-[1.02]'
          : 'border-white/5 hover:border-white/20 hover:scale-[1.01]'
      }`}
    >
      {!loaded && !error && (
        <div className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-portal-green/30 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {error && (
        <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
          <span className="text-[10px] text-gray-600">failed</span>
        </div>
      )}
      <img
        src={template.url}
        alt={template.name}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-opacity ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      {selected?.id === template.id && (
        <div className="absolute top-1 right-1 w-3 h-3 bg-portal-green rounded-full border border-space-900" />
      )}
    </button>
  )
}

export default function TemplateBrowser({ templates, loading, selected, onSelect, search, onSearchChange }) {
  const scrollRef = useRef(null)

  return (
    <div className="flex flex-col h-full">
      <div className="relative mb-3">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={14} />
        <input
          type="text"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search templates..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-8 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-portal-green/40 transition"
        />
        {search && (
          <button onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400">
            <FiX size={14} />
          </button>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-thin pr-1"
        style={{ scrollbarWidth: 'thin' }}
      >
        {loading && templates.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            <div className="w-6 h-6 border-2 border-portal-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : templates.length === 0 ? (
          <div className="text-center py-8 text-gray-600 text-sm">
            {search ? `No templates match "${search}"` : 'No templates loaded'}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pb-2">
            {templates.map(t => (
              <Thumbnail key={t.id} template={t} selected={selected} onSelect={onSelect} />
            ))}
          </div>
        )}
      </div>

      <div className="text-[10px] text-gray-700 font-mono mt-2 text-center">
        {templates.length} templates
      </div>
    </div>
  )
}
