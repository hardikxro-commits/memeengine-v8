import { createContext, useContext, useState, useCallback } from 'react'
import { getMemeCount, incrementMemeCount, addToHistory } from '../utils/storage'

const AppContext = createContext()

const DEFAULT_STYLES = {
  top: { fontSize: 48, color: '#FFFFFF', stroke: '#000000', strokeWidth: 4, font: 'Impact', align: 'center' },
  middle: { fontSize: 36, color: '#FFFFFF', stroke: '#000000', strokeWidth: 4, font: 'Impact', align: 'center' },
  bottom: { fontSize: 48, color: '#FFFFFF', stroke: '#000000', strokeWidth: 4, font: 'Impact', align: 'center' },
}

const DEFAULT_POSITIONS = {
  top: { x: 50, y: 2 },
  middle: { x: 50, y: 45 },
  bottom: { x: 50, y: 82 },
}

export function AppProvider({ children }) {
  const [memeCount, setMemeCount] = useState(getMemeCount)
  const [activeTab, setActiveTab] = useState('create')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [texts, setTexts] = useState({ top: '', middle: '', bottom: '' })
  const [styles, setStyles] = useState(DEFAULT_STYLES)
  const [positions, setPositions] = useState(DEFAULT_POSITIONS)
  const [doodles, setDoodles] = useState([])

  const selectTemplate = useCallback((template) => {
    setSelectedTemplate(template)
    setPositions(DEFAULT_POSITIONS)
    setDoodles([])
  }, [])

  const updateText = useCallback((position, value) => {
    setTexts(prev => ({ ...prev, [position]: value }))
  }, [])

  const updateStyle = useCallback((position, key, value) => {
    setStyles(prev => ({
      ...prev,
      [position]: { ...prev[position], [key]: value }
    }))
  }, [])

  const updatePosition = useCallback((id, x, y) => {
    setPositions(prev => ({ ...prev, [id]: { x, y } }))
  }, [])

  const updateDoodles = useCallback((fn) => {
    setDoodles(prev => fn(prev))
  }, [])

  const resetStyles = useCallback(() => {
    setStyles(DEFAULT_STYLES)
    setPositions(DEFAULT_POSITIONS)
  }, [])

  const clearAll = useCallback(() => {
    setTexts({ top: '', middle: '', bottom: '' })
    setDoodles([])
  }, [])

  const addMeme = useCallback((meme) => {
    const count = incrementMemeCount()
    setMemeCount(count)
    addToHistory(meme)
  }, [])

  const memeData = selectedTemplate ? {
    templateUrl: selectedTemplate.url,
    bgColor: selectedTemplate.bgColor,
    ...texts,
    styles,
    positions,
    doodles,
  } : null

  return (
    <AppContext.Provider value={{
      memeCount, activeTab, selectedTemplate, texts, styles, positions, doodles, memeData,
      setActiveTab, selectTemplate, updateText, updateStyle, updatePosition, updateDoodles,
      resetStyles, clearAll, addMeme,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
