import { FiSearch, FiGrid, FiHome, FiClock } from 'react-icons/fi'

export default function NavBar({ activeTab, onTabChange, memeCount }) {
  const tabs = [
    { id: 'create', label: 'Create', icon: FiHome },
    { id: 'browse', label: 'Browse', icon: FiGrid },
    { id: 'history', label: 'History', icon: FiClock },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-l-0 border-r-0 border-b-portal-green/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-portal-green animate-portal-spin flex items-center justify-center text-xs font-bold text-portal-green">
            M
          </div>
          <span className="font-meme text-xl text-portal-green tracking-wider">
            MEMEENGINE
          </span>
          <span className="text-xs text-portal-cyan font-bold">V8</span>
          <span className="hidden sm:inline text-[10px] text-gray-600 font-mono border border-portal-green/10 rounded px-2 py-0.5">
            *burp* manual mode
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition ${
                activeTab === tab.id
                  ? 'bg-portal-green/10 text-portal-green border border-portal-green/20'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-600">
            <span className="text-portal-green font-bold">{memeCount}</span> memes
          </span>
        </div>
      </div>

      <div className="md:hidden px-4 pb-3 flex gap-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs transition ${
              activeTab === tab.id
                ? 'bg-portal-green/10 text-portal-green border border-portal-green/20'
                : 'text-gray-500 border border-transparent'
            }`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
