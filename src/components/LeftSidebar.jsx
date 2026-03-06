import React, { useState } from 'react'
import { Plus, Search, MoreVertical, Copy, Trash2, Download, Clock } from 'lucide-react'
import useStore from '../store'
import { TEMPLATES } from '../data/templates'
import { THEMES } from '../data/themes'

export default function LeftSidebar() {
  const { savedCards, loadCard, deleteCard, duplicateCard, setShowTemplateModal, card: currentCard } = useStore()
  const [search, setSearch] = useState('')
  const [contextMenu, setContextMenu] = useState(null)

  const filtered = savedCards.filter(c =>
    c.card.title?.toLowerCase().includes(search.toLowerCase()) ||
    c.card.type?.toLowerCase().includes(search.toLowerCase())
  )

  const handleContextMenu = (e, cardId) => {
    e.preventDefault()
    e.stopPropagation()
    setContextMenu({ cardId, x: e.clientX, y: e.clientY })
  }

  return (
    <div
      style={{
        width: 240,
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRight: '1px solid #E5E7EB',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div style={{ padding: '14px 14px 10px' }}>
        <button
          onClick={() => setShowTemplateModal(true)}
          style={{
            width: '100%',
            height: 34,
            borderRadius: 8,
            border: '1.5px dashed #D1FAE5',
            background: 'linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 100%)',
            color: '#16A34A',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #DCFCE7 0%, #D1FAE5 100%)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 100%)' }}
        >
          <Plus size={14} />
          New Card
        </button>
      </div>

      {/* Search */}
      <div style={{ padding: '0 14px 10px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search cards..."
            style={{
              width: '100%',
              height: 30,
              paddingLeft: 28,
              paddingRight: 10,
              fontSize: 12,
              borderRadius: 7,
              border: '1px solid #E5E7EB',
              background: '#F9FAFB',
              color: '#374151',
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Section label */}
      <div style={{ padding: '4px 14px 6px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        My Cards ({filtered.length})
      </div>

      {/* Cards list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 10px 10px' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', color: '#9CA3AF', fontSize: 12, padding: '24px 8px' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>📋</div>
            {search ? 'No cards match' : 'No saved cards yet'}
          </div>
        )}
        {filtered.map(({ card }) => {
          const tpl = TEMPLATES[card.type]
          const theme = tpl ? THEMES[tpl.defaultTheme] : THEMES['policy-green']
          const isActive = card.id === currentCard.id

          return (
            <div
              key={card.id}
              onClick={() => loadCard(card.id)}
              onContextMenu={e => handleContextMenu(e, card.id)}
              style={{
                padding: '8px 10px',
                borderRadius: 8,
                cursor: 'pointer',
                marginBottom: 4,
                border: isActive ? `1.5px solid ${theme?.accent || '#4CAF50'}` : '1.5px solid transparent',
                backgroundColor: isActive ? `${theme?.accent}10` : 'transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = '#F9FAFB' }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              {/* Mini card preview */}
              <div
                style={{
                  width: '100%',
                  height: 64,
                  borderRadius: 6,
                  overflow: 'hidden',
                  marginBottom: 7,
                  background: theme?.previewGradient || '#1B5E20',
                  position: 'relative',
                }}
              >
                <div style={{
                  padding: '8px 8px 6px',
                  position: 'relative',
                  zIndex: 1,
                }}>
                  <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3 }}>
                    {card.categoryLabel}
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'white', lineHeight: 1.2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {card.title}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#111827', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {card.title}
                  </div>
                  <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>
                    {tpl?.name || card.type}
                  </div>
                </div>
                <button
                  onClick={e => handleContextMenu(e, card.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', borderRadius: 4, color: '#9CA3AF', flexShrink: 0 }}
                >
                  <MoreVertical size={12} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Context menu */}
      {contextMenu && (
        <>
          <div
            style={{ position: 'fixed', inset: 0, zIndex: 998 }}
            onClick={() => setContextMenu(null)}
          />
          <div
            style={{
              position: 'fixed',
              top: contextMenu.y,
              left: contextMenu.x,
              zIndex: 999,
              backgroundColor: 'white',
              borderRadius: 8,
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              border: '1px solid #E5E7EB',
              padding: '4px',
              minWidth: 160,
            }}
          >
            <ContextMenuItem
              icon={<Copy size={13} />}
              label="Duplicate"
              onClick={() => { duplicateCard(contextMenu.cardId); setContextMenu(null) }}
            />
            <ContextMenuItem
              icon={<Download size={13} />}
              label="Load Card"
              onClick={() => { loadCard(contextMenu.cardId); setContextMenu(null) }}
            />
            <div style={{ height: 1, backgroundColor: '#F3F4F6', margin: '4px 0' }} />
            <ContextMenuItem
              icon={<Trash2 size={13} />}
              label="Delete"
              danger
              onClick={() => { deleteCard(contextMenu.cardId); setContextMenu(null) }}
            />
          </div>
        </>
      )}
    </div>
  )
}

function ContextMenuItem({ icon, label, onClick, danger }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        padding: '7px 10px',
        borderRadius: 6,
        border: 'none',
        background: hovered ? (danger ? '#FEF2F2' : '#F9FAFB') : 'none',
        color: danger ? '#DC2626' : '#374151',
        fontSize: 12,
        fontWeight: 500,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        textAlign: 'left',
      }}
    >
      {icon}
      {label}
    </button>
  )
}
