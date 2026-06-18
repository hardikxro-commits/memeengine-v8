import { useCallback, useRef, useState } from 'react'
import { useApp } from './context/AppContext'
import { useTemplates } from './hooks/useTemplates'
import { downloadMeme } from './utils/canvas'
import { getHistory } from './utils/storage'
import CosmicBackground from './components/CosmicBackground'
import NavBar from './components/NavBar'
import TemplateBrowser from './components/TemplateBrowser'
import TextEditor from './components/TextEditor'
import ControlsPanel from './components/ControlsPanel'
import MemeCanvas from './components/MemeCanvas'
import Preloader from './components/Preloader'
import Hero from './components/Hero'

function CreateView({ templates, allTemplates, loading, search, setSearch }) {
  const { selectedTemplate, texts, styles, positions, doodles, memeData, selectTemplate, updateText, updateStyle, updatePosition, updateDoodles, resetStyles, clearAll, addMeme } = useApp()
  const dataUrlRef = useRef(null)
  const fileRef = useRef(null)
  const [doodleMode, setDoodleMode] = useState(null)

  const handleDataUrl = useCallback((url) => {
    dataUrlRef.current = url
  }, [])

  const handleDownload = useCallback((fmt) => {
    if (!dataUrlRef.current) return
    addMeme({
      templateName: selectedTemplate?.name || 'custom',
      templateUrl: selectedTemplate?.url || '',
      bgColor: selectedTemplate?.bgColor,
      texts,
      styles,
      positions,
      doodles,
      dataUrl: dataUrlRef.current,
    })
    if (fmt === 'jpeg') {
      const img = new Image()
      img.onload = () => {
        const c = document.createElement('canvas')
        c.width = img.width
        c.height = img.height
        c.getContext('2d').drawImage(img, 0, 0)
        c.toBlob(blob => {
          if (!blob) return
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.download = `${selectedTemplate?.name || 'meme'}.jpg`
          a.href = url
          a.click()
          URL.revokeObjectURL(url)
        }, 'image/jpeg', 0.95)
      }
      img.src = dataUrlRef.current
    } else {
      downloadMeme(dataUrlRef.current, `${selectedTemplate?.name || 'meme'}.png`)
    }
  }, [selectedTemplate, texts, styles, positions, doodles, addMeme])

  const handleClear = useCallback(() => {
    clearAll()
  }, [clearAll])

  const handleUpload = useCallback(() => {
    fileRef.current?.click()
  }, [])

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      selectTemplate({
        id: 'custom_upload',
        name: file.name.replace(/\.[^.]+$/, ''),
        url: ev.target.result,
        w: 0,
        h: 0,
        box_count: 3,
      })
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }, [selectTemplate])

  const handleShuffle = useCallback(() => {
    const pool = search ? templates : allTemplates
    if (pool.length === 0) return
    const pick = pool[Math.floor(Math.random() * pool.length)]
    selectTemplate(pick)
  }, [allTemplates, templates, search, selectTemplate])

  const handleBlank = useCallback(() => {
    selectTemplate({
      id: '__blank__',
      name: 'Blank Canvas',
      url: '__blank__',
      bgColor: '#FFFFFF',
      w: 800,
      h: 800,
      box_count: 3,
    })
  }, [selectTemplate])

  const toggleDoodle = useCallback(() => {
    setDoodleMode(prev => prev ? null : { color: '#000000', size: 4, tool: 'pen' })
  }, [])

  const setDoodleColor = useCallback((color) => {
    setDoodleMode(prev => prev ? { ...prev, color } : null)
  }, [])

  const setDoodleSize = useCallback((size) => {
    setDoodleMode(prev => prev ? { ...prev, size } : null)
  }, [])

  const setDoodleTool = useCallback((tool) => {
    setDoodleMode(prev => prev ? { ...prev, tool } : null)
  }, [])

  const handleDoodleStroke = useCallback((action, stroke) => {
    if (action === 'end' && stroke) {
      updateDoodles(prev => [...prev, stroke])
    }
  }, [updateDoodles])

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <div className="lg:w-72 xl:w-80 shrink-0 glass-card p-3 overflow-hidden flex flex-col lg:sticky lg:max-h-[calc(100vh-12rem)]">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            Templates
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleShuffle}
              className="text-[10px] font-mono text-gray-500 hover:text-portal-green transition flex items-center gap-1"
              title="Random template"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 2h2l1.5 3L6 2h3M1 8h2l1.5-3L6 8h3"/>
              </svg>
            </button>
            <button
              onClick={handleUpload}
              className="text-[10px] font-mono text-portal-green hover:text-portal-green/80 transition flex items-center gap-1"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 1v8M1 5h8"/>
              </svg>
              Upload
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </div>
        <div className="flex gap-1.5 mb-2">
          <button
            onClick={handleBlank}
            className={`flex-1 text-[10px] font-mono py-1.5 rounded-xl border transition ${
              selectedTemplate?.id === '__blank__'
                ? 'bg-portal-green/15 text-portal-green border-portal-green/30'
                : 'border-white/10 text-gray-500 hover:text-gray-300 hover:border-white/20'
            }`}
          >
            + Blank
          </button>
          <button
            onClick={toggleDoodle}
            className={`flex-1 text-[10px] font-mono py-1.5 rounded-xl border transition ${
              doodleMode
                ? 'bg-portal-pink/15 text-portal-pink border-portal-pink/30'
                : 'border-white/10 text-gray-500 hover:text-gray-300 hover:border-white/20'
            }`}
          >
            {doodleMode ? '✏️ Draw' : '✏️ Draw'}
          </button>
        </div>
        <TemplateBrowser
          templates={templates}
          loading={loading}
          selected={selectedTemplate}
          onSelect={selectTemplate}
          search={search}
          onSearchChange={setSearch}
        />
      </div>

      <div className="flex-1 flex flex-col gap-4 min-w-0">
        {doodleMode && (
          <div className="glass-card p-2 flex items-center gap-3">
            <div className="text-[9px] font-mono text-gray-600 uppercase tracking-wider">Draw</div>
            <input
              type="color"
              value={doodleMode.color}
              onChange={e => setDoodleColor(e.target.value)}
              className="w-7 h-7 rounded-lg cursor-pointer border border-white/10 bg-transparent"
            />
            <input
              type="range"
              min={1}
              max={20}
              value={doodleMode.size}
              onChange={e => setDoodleSize(Number(e.target.value))}
              className="w-20 accent-portal-green"
            />
            <span className="text-[10px] font-mono text-gray-500 w-6">{doodleMode.size}px</span>
            <div className="border-l border-white/10 h-5" />
            <button
              onClick={() => setDoodleTool('pen')}
              className={`text-[10px] font-mono px-2 py-1 rounded-lg border transition ${
                doodleMode.tool === 'pen'
                  ? 'border-portal-green/30 text-portal-green bg-portal-green/10'
                  : 'border-white/10 text-gray-500 hover:text-gray-300'
              }`}
            >
              Pen
            </button>
            <button
              onClick={() => setDoodleTool('eraser')}
              className={`text-[10px] font-mono px-2 py-1 rounded-lg border transition ${
                doodleMode.tool === 'eraser'
                  ? 'border-portal-pink/30 text-portal-pink bg-portal-pink/10'
                  : 'border-white/10 text-gray-500 hover:text-gray-300'
              }`}
            >
              Eraser
            </button>
            <div className="flex-1" />
            <button
              onClick={() => { updateDoodles(() => []); setDoodleMode({ color: '#000000', size: 4, tool: 'pen' }) }}
              className="text-[10px] font-mono px-2 py-1 rounded-lg border border-white/10 text-gray-500 hover:text-gray-300 transition"
            >
              Clear
            </button>
            <button
              onClick={toggleDoodle}
              className="text-[10px] font-mono px-2 py-1 rounded-lg bg-portal-green/15 text-portal-green border border-portal-green/30 transition"
            >
              Done
            </button>
          </div>
        )}
        <div className="glass-card p-4">
          <MemeCanvas
            memeData={memeData}
            positions={positions}
            onPositionChange={updatePosition}
            onRender={handleDataUrl}
            doodleMode={doodleMode}
            onDoodleStroke={handleDoodleStroke}
          />
        </div>

        {selectedTemplate && (
          <>
            <div className="glass-card p-4">
              <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-3">
                Text Editor
              </div>
              <TextEditor
                texts={texts}
                onChange={updateText}
                styles={styles}
                onStyleChange={updateStyle}
              />
            </div>

            <div className="glass-card p-4">
              <ControlsPanel
                selectedTemplate={selectedTemplate}
                onClear={handleClear}
                onDownload={handleDownload}
                dataUrl={dataUrlRef.current}
                onResetStyles={resetStyles}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const { activeTab, setActiveTab, memeCount } = useApp()
  const { templates, allTemplates, loading, search, setSearch } = useTemplates()

  return (
    <div className="relative min-h-screen">
      <CosmicBackground />
      <Preloader loading={loading} />
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} memeCount={memeCount} />
      <main className="relative z-10 pt-24 px-4 pb-8 max-w-7xl mx-auto">
        <Hero />
        {activeTab === 'create' && <CreateView templates={templates} allTemplates={allTemplates} loading={loading} search={search} setSearch={setSearch} />}
        {activeTab === 'browse' && (
          <div className="glass-card p-6">
            <h2 className="text-sm font-mono text-gray-400 mb-4">All Templates</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {templates.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setActiveTab('create') }}
                  className="aspect-square rounded-xl overflow-hidden border border-white/5 hover:border-portal-green/30 transition group"
                >
                  <img
                    src={t.url}
                    alt={t.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'history' && <HistoryView />}
      </main>

      <footer className="py-4 border-t border-portal-green/5 mt-8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-[9px] text-gray-700 font-mono">
            MEMEENGINE V8 — handmade memes, no AI required
          </div>
        </div>
      </footer>
    </div>
  )
}

function HistoryView() {
  const { selectTemplate, setActiveTab, updateText, updateStyle, updatePosition } = useApp()
  const [history, setHistory] = useState(getHistory)

  const restoreMeme = useCallback((m) => {
    selectTemplate({
      id: 'history_' + m.id,
      name: m.templateName || 'History Meme',
      url: m.templateUrl || '',
      w: 0, h: 0, box_count: 3,
    })
    if (m.texts) {
      Object.entries(m.texts).forEach(([k, v]) => updateText(k, v))
    }
    if (m.styles) {
      Object.entries(m.styles).forEach(([k, v]) => {
        Object.entries(v).forEach(([sk, sv]) => updateStyle(k, sk, sv))
      })
    }
    if (m.positions) {
      Object.entries(m.positions).forEach(([k, v]) => updatePosition(k, v.x, v.y))
    }
    setActiveTab('create')
  }, [selectTemplate, updateText, updateStyle, updatePosition, setActiveTab])

  const handleClearAll = useCallback(() => {
    clearHistory()
    setHistory([])
  }, [])

  const formatDate = (ts) => {
    try {
      const d = new Date(ts)
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    } catch { return '' }
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-mono text-gray-400">Meme History</h2>
        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-[10px] font-mono text-gray-600 hover:text-portal-pink transition"
          >
            Clear all
          </button>
        )}
      </div>
      {history.length === 0 ? (
        <p className="text-sm text-gray-700 font-mono">No memes created yet. Download a meme to save it here.</p>
      ) : (
        <div className="space-y-2 max-h-[65vh] overflow-y-auto">
          {history.slice().reverse().map((m) => (
            <div key={m.id} className="flex gap-3 items-start rounded-xl border border-white/5 p-2 hover:border-portal-green/20 transition group">
              <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-white/5">
                {m.dataUrl && (
                  <img src={m.dataUrl} alt="" className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-mono text-gray-300 truncate">{m.templateName || 'Untitled'}</div>
                <div className="text-[9px] font-mono text-gray-600 truncate mt-0.5">
                  {[m.texts?.top, m.texts?.middle, m.texts?.bottom].filter(Boolean).join(' | ') || 'no text'}
                </div>
                <div className="text-[8px] font-mono text-gray-700 mt-0.5">{formatDate(m.timestamp)}</div>
              </div>
              <button
                onClick={() => restoreMeme(m)}
                className="shrink-0 text-[9px] font-mono px-2 py-1 rounded-lg border border-white/10 text-gray-600 hover:text-portal-green hover:border-portal-green/30 transition opacity-0 group-hover:opacity-100"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
