import React, { useRef, useEffect, useState, useCallback } from 'react'
import { ZoomIn, ZoomOut, Maximize2, Monitor, Minimize } from 'lucide-react'
import CardPreview from './CardPreview'
import { CARD_DIMENSIONS } from '../data/templates'
import useStore from '../store'

const ZOOM_STEPS = [25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200]

export default function Canvas({ cardRef }) {
  const { card, design, layout, zoom, isPresenting, setZoom, setIsPresenting } = useStore()
  const containerRef = useRef(null)
  const [containerSize, setContainerSize] = useState({ w: 800, h: 600 })

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setContainerSize({ w: containerRef.current.offsetWidth, h: containerRef.current.offsetHeight })
      }
    }
    update()
    const observer = new ResizeObserver(update)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const dims = CARD_DIMENSIONS[layout.orientation] || CARD_DIMENSIONS['portrait-a4']
  const fitScale = Math.min(
    (containerSize.w - 80) / dims.width,
    (containerSize.h - 100) / dims.height
  ) * 0.95

  const scale = (zoom / 100)

  const zoomIn = () => {
    const nextStep = ZOOM_STEPS.find(s => s > zoom) || ZOOM_STEPS[ZOOM_STEPS.length - 1]
    setZoom(nextStep)
  }

  const zoomOut = () => {
    const prevStep = [...ZOOM_STEPS].reverse().find(s => s < zoom) || ZOOM_STEPS[0]
    setZoom(prevStep)
  }

  const fitToScreen = useCallback(() => {
    setZoom(Math.round(fitScale * 100))
  }, [fitScale, setZoom])

  useEffect(() => {
    fitToScreen()
  }, [layout.orientation])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === '=') { e.preventDefault(); zoomIn() }
      if ((e.metaKey || e.ctrlKey) && e.key === '-') { e.preventDefault(); zoomOut() }
      if ((e.metaKey || e.ctrlKey) && e.key === '0') { e.preventDefault(); fitToScreen() }
      if (e.key === 'Escape' && isPresenting) setIsPresenting(false)
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); useStore.getState().undo() }
      if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); useStore.getState().redo() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom, isPresenting])

  if (isPresenting) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.92)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
        }}
        onClick={() => setIsPresenting(false)}
      >
        <div onClick={e => e.stopPropagation()} style={{ transform: `scale(${Math.min((window.innerWidth - 80) / dims.width, (window.innerHeight - 80) / dims.height) * 0.95})`, transformOrigin: 'center center' }}>
          <CardPreview ref={cardRef} card={card} design={design} layout={layout} />
        </div>
        <button
          onClick={() => setIsPresenting(false)}
          style={{
            position: 'fixed',
            top: 20,
            right: 20,
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            color: 'white',
            borderRadius: 8,
            padding: '8px 14px',
            cursor: 'pointer',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Minimize size={14} /> Exit
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-canvas" style={{ minWidth: 0 }}>
      {/* Canvas area */}
      <div
        ref={containerRef}
        className="flex-1 dot-grid overflow-auto"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 40,
          minHeight: 0,
        }}
      >
        {/* Ambient glow blobs */}
        <div style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(27,94,32,0.06) 0%, transparent 70%)',
          top: '10%',
          left: '15%',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(13,43,92,0.05) 0%, transparent 70%)',
          bottom: '15%',
          right: '10%',
          pointerEvents: 'none',
        }} />

        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            transition: 'transform 0.15s ease',
            willChange: 'transform',
          }}
        >
          <CardPreview ref={cardRef} card={card} design={design} layout={layout} />
        </div>
      </div>

      {/* Zoom toolbar */}
      <div
        style={{
          height: 44,
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderTop: '1px solid #E5E7EB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          padding: '0 16px',
          backdropFilter: 'blur(8px)',
        }}
      >
        <button
          onClick={zoomOut}
          title="Zoom out (⌘-)"
          style={toolbarBtnStyle}
        >
          <ZoomOut size={15} />
        </button>

        <button
          onClick={fitToScreen}
          style={{
            ...toolbarBtnStyle,
            width: 'auto',
            padding: '0 12px',
            minWidth: 72,
            fontSize: 12,
            fontWeight: 600,
            color: '#374151',
            letterSpacing: '-0.01em',
          }}
          title="Fit to screen (⌘0)"
        >
          {zoom}%
        </button>

        <button
          onClick={zoomIn}
          title="Zoom in (⌘+)"
          style={toolbarBtnStyle}
        >
          <ZoomIn size={15} />
        </button>

        <div style={{ width: 1, height: 20, backgroundColor: '#E5E7EB', margin: '0 8px' }} />

        <button
          onClick={() => setZoom(100)}
          style={{ ...toolbarBtnStyle, fontSize: 11, width: 'auto', padding: '0 10px', color: zoom === 100 ? '#1B5E20' : '#6B7280' }}
          title="100%"
        >
          1:1
        </button>

        <button
          onClick={fitToScreen}
          style={{ ...toolbarBtnStyle, color: '#6B7280' }}
          title="Fit"
        >
          <Maximize2 size={14} />
        </button>

        <button
          onClick={() => setIsPresenting(true)}
          style={{ ...toolbarBtnStyle, color: '#6B7280' }}
          title="Present mode"
        >
          <Monitor size={14} />
        </button>

        <div style={{ position: 'absolute', right: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 10, color: '#9CA3AF', fontFamily: 'Inter, system-ui' }}>
            {CARD_DIMENSIONS[layout.orientation]?.label || 'A4'}
          </span>
        </div>
      </div>
    </div>
  )
}

const toolbarBtnStyle = {
  width: 30,
  height: 28,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  background: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  color: '#4B5563',
  transition: 'background 0.1s',
}
