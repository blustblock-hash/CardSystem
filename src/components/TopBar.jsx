import React, { useEffect, useState } from 'react'
import { LayoutTemplate, Save, Undo2, Redo2, Monitor, Download, ChevronDown, Check, Circle } from 'lucide-react'
import useStore from '../store'

export default function TopBar() {
  const { saveStatus, showTemplateModal, setShowTemplateModal, isPresenting, setIsPresenting } = useStore()
  const [showSaved, setShowSaved] = useState(false)
  const card = useStore(s => s.card)

  useEffect(() => {
    if (saveStatus === 'saved') {
      setShowSaved(true)
      const t = setTimeout(() => setShowSaved(false), 2500)
      return () => clearTimeout(t)
    }
  }, [saveStatus])

  return (
    <div
      style={{
        height: 52,
        backgroundColor: 'rgba(255,255,255,0.97)',
        borderBottom: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 8,
        backdropFilter: 'blur(10px)',
        zIndex: 100,
        position: 'relative',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 8 }}>
        <div style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          background: 'linear-gradient(135deg, #1B5E20 0%, #43A047 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span style={{ color: 'white', fontSize: 14, fontWeight: 900, letterSpacing: '-0.04em' }}>E</span>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', letterSpacing: '-0.01em', lineHeight: 1 }}>
            Executive Card Studio
          </div>
          <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>
            {card.type?.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}
          </div>
        </div>
      </div>

      <div style={{ width: 1, height: 28, backgroundColor: '#E5E7EB', margin: '0 4px' }} />

      {/* New Template */}
      <TopBarButton
        icon={<LayoutTemplate size={14} />}
        label="Templates"
        onClick={() => setShowTemplateModal(true)}
        primary
      />

      <div style={{ flex: 1 }} />

      {/* Card title indicator */}
      <div style={{
        maxWidth: 240,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        fontSize: 12,
        color: '#6B7280',
        fontWeight: 500,
      }}>
        {card.title}
      </div>

      <div style={{ flex: 1 }} />

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <TopBarButton
          icon={<Undo2 size={14} />}
          onClick={() => useStore.getState().undo()}
          title="Undo (⌘Z)"
        />
        <TopBarButton
          icon={<Redo2 size={14} />}
          onClick={() => useStore.getState().redo()}
          title="Redo (⌘Y)"
        />

        <div style={{ width: 1, height: 20, backgroundColor: '#E5E7EB', margin: '0 4px' }} />

        <TopBarButton
          icon={<Monitor size={14} />}
          label="Present"
          onClick={() => setIsPresenting(true)}
          title="Present mode"
        />

        <TopBarButton
          icon={<Save size={14} />}
          label="Save"
          onClick={() => useStore.getState().saveCurrentCard()}
        />
      </div>

      {/* Save status toast */}
      {showSaved && (
        <div
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            backgroundColor: 'rgba(255,255,255,0.97)',
            border: '1px solid #E5E7EB',
            borderRadius: 10,
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            fontSize: 12,
            fontWeight: 500,
            color: '#374151',
            zIndex: 9999,
            animation: 'toast 0.3s ease-out',
          }}
        >
          <div style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: '#DCFCE7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Check size={11} color="#16A34A" strokeWidth={3} />
          </div>
          Saved
          <span style={{ color: '#9CA3AF', fontSize: 10 }}>just now</span>
        </div>
      )}
    </div>
  )
}

function TopBarButton({ icon, label, onClick, primary, title }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      title={title}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        padding: label ? '0 10px' : '0 8px',
        height: 30,
        borderRadius: 7,
        border: primary ? 'none' : '1px solid transparent',
        background: primary
          ? 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)'
          : hovered ? '#F3F4F6' : 'none',
        color: primary ? 'white' : '#374151',
        fontSize: 12,
        fontWeight: 500,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'all 0.15s',
      }}
    >
      {icon}
      {label && <span>{label}</span>}
    </button>
  )
}
