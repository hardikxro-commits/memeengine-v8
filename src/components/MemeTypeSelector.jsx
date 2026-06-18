import { useApp } from '../context/AppContext'
import { MEME_TYPES } from '../config/humorEngine'

export default function MemeTypeSelector() {
  const { selectedType, setSelectedType } = useApp()

  return (
    <section className="relative z-10 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-meme text-3xl text-portal-green mb-6 tracking-wide">
          SELECT MEME <span className="text-portal-cyan">DIMENSION</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {MEME_TYPES.map(type => {
            const isSelected = selectedType === type.id
            return (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`
                  glass-card p-4 text-center transition-all duration-300 cursor-pointer
                  ${isSelected
                    ? 'border-portal-green/50 portal-glow scale-105'
                    : 'hover:glass-card-hover'
                  }
                `}
              >
                <div className={`text-3xl mb-2 ${isSelected ? 'animate-bounce' : ''}`}>
                  {type.icon}
                </div>
                <div className={`font-meme text-sm uppercase tracking-wider ${isSelected ? 'text-portal-green' : 'text-gray-400'}`}>
                  {type.name}
                </div>
                <div className="text-[10px] text-gray-600 mt-1 leading-tight">
                  {type.description}
                </div>
                {isSelected && (
                  <div className="mt-2 text-[10px] text-portal-green/60 font-mono">
                    temp: {type.temp}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
