import React, { useState } from 'react'
import { X, ArrowRight, Search } from 'lucide-react'
import useStore from '../store'
import { TEMPLATE_LIST, TEMPLATE_CATEGORIES } from '../data/templates'

const CATEGORY_COLORS = {
  'All': '#6B7280',
  'Strategy': '#7C3AED',
  'Reporting': '#0369A1',
  'Performance': '#16A34A',
  'Operations': '#C2410C',
}

export default function TemplateModal() {
  const { showTemplateModal, setShowTemplateModal, newCardFromTemplate } = useStore()
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [hoveredId, setHoveredId] = useState(null)

  if (!showTemplateModal) return null

  const filtered = TEMPLATE_LIST.filter(t => {
    const matchCat = activeCategory === 'All' || t.category === activeCategory
    const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(6px)',
        animation: 'fadeIn 0.2s ease-out',
      }}
      onClick={() => setShowTemplateModal(false)}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 860,
          maxWidth: '95vw',
          maxHeight: '90vh',
          backgroundColor: 'white',
          borderRadius: 20,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 32px 80px rgba(0,0,0,0.25)',
          animation: 'slideUp 0.3s ease-out',
        }}
      >
        {/* Modal header */}
        <div
          style={{
            padding: '24px 28px 20px',
            borderBottom: '1px solid #F3F4F6',
            position: 'relative',
          }}
        >
          {/* Background ambient blobs */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(27,94,32,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -40, left: 60, width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', letterSpacing: '-0.02em', margin: 0 }}>
                Choose a Template
              </h2>
              <p style={{ fontSize: 13, color: '#6B7280', marginTop: 4, fontWeight: 400 }}>
                Select a template to get started with pre-filled content and optimized layout.
              </p>
            </div>
            <button
              onClick={() => setShowTemplateModal(false)}
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid #E5E7EB',
                background: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6B7280',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Search + filter */}
          <div style={{ display: 'flex', gap: 10, marginTop: 16, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search templates..."
                autoFocus
                style={{
                  width: '100%',
                  height: 36,
                  paddingLeft: 36,
                  paddingRight: 12,
                  fontSize: 13,
                  borderRadius: 9,
                  border: '1px solid #E5E7EB',
                  outline: 'none',
                  background: '#F9FAFB',
                  color: '#374151',
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {TEMPLATE_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0 14px',
                    height: 34,
                    borderRadius: 8,
                    border: 'none',
                    background: activeCategory === cat ? CATEGORY_COLORS[cat] : '#F3F4F6',
                    color: activeCategory === cat ? 'white' : '#6B7280',
                    fontSize: 12,
                    fontWeight: activeCategory === cat ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Template grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px 28px' }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
              No templates found for "{search}"
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
            {filtered.map(template => (
              <TemplateCard
                key={template.id}
                template={template}
                isHovered={hoveredId === template.id}
                onHover={() => setHoveredId(template.id)}
                onLeave={() => setHoveredId(null)}
                onSelect={() => newCardFromTemplate(template.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function TemplateCard({ template, isHovered, onHover, onLeave, onSelect }) {
  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        borderRadius: 14,
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1.5px solid',
        borderColor: isHovered ? 'rgba(27,94,32,0.3)' : '#F3F4F6',
        boxShadow: isHovered ? '0 12px 32px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.05)',
        transform: isHovered ? 'translateY(-3px) scale(1.01)' : 'none',
        transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
      onClick={onSelect}
    >
      {/* Gradient preview area */}
      <div
        style={{
          height: 140,
          background: template.gradient,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Floating shape */}
        <div style={{
          position: 'absolute',
          right: -20,
          top: -20,
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.12)',
        }} />
        <div style={{
          position: 'absolute',
          right: 20,
          bottom: -30,
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
        }} />

        {/* Category pill */}
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
            color: 'white',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '3px 8px',
            borderRadius: 5,
          }}>
            {template.category}
          </span>
        </div>

        {/* Mini card preview inside the gradient */}
        <div style={{ position: 'absolute', bottom: 10, left: 12, right: 12 }}>
          <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 3 }}>
            {template.defaultCard.categoryLabel}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'white', lineHeight: 1.2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {template.defaultCard.title}
          </div>
        </div>
      </div>

      {/* Card info */}
      <div style={{ padding: '12px 14px 14px', backgroundColor: 'white' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 3 }}>
          {template.name}
        </div>
        <div style={{ fontSize: 11, color: '#6B7280', lineHeight: 1.4, marginBottom: 10 }}>
          {template.description}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 10, color: '#9CA3AF' }}>
            {template.defaultCard.sections.length} sections
          </span>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12,
              fontWeight: 600,
              color: isHovered ? '#1B5E20' : '#9CA3AF',
              transition: 'color 0.15s',
            }}
          >
            Use Template <ArrowRight size={12} />
          </div>
        </div>
      </div>
    </div>
  )
}
