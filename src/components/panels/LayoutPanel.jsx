import React from 'react'
import { Monitor, Smartphone, Square, Maximize } from 'lucide-react'
import useStore from '../../store'
import { CARD_DIMENSIONS } from '../../data/templates'

const ORIENTATIONS = [
  { id: 'portrait-a4', icon: <Smartphone size={14} />, label: 'Portrait A4', sub: '210×297mm' },
  { id: 'landscape-a4', icon: <Monitor size={14} />, label: 'Landscape A4', sub: '297×210mm' },
  { id: '16:9', icon: <Maximize size={14} />, label: '16:9 Wide', sub: '1280×720' },
  { id: 'square', icon: <Square size={14} />, label: 'Square', sub: '1:1' },
]

const GRIDS = [
  { id: 'single', label: 'Single Column', desc: 'All sections stacked vertically' },
  { id: 'two-column', label: 'Two Column', desc: 'Sections distributed left and right' },
]

const SPACINGS = [
  { id: 'compact', label: 'Compact', padding: { header: 28, body: 28, footer: 16 } },
  { id: 'balanced', label: 'Balanced', padding: { header: 40, body: 40, footer: 24 } },
  { id: 'airy', label: 'Airy', padding: { header: 52, body: 52, footer: 32 } },
]

export default function LayoutPanel() {
  const { layout, updateLayout, updateLayoutPadding } = useStore()

  const setSpacing = (spacingId) => {
    const s = SPACINGS.find(s => s.id === spacingId)
    if (!s) return
    updateLayout({ spacing: spacingId })
    updateLayoutPadding(s.padding)
  }

  return (
    <div style={{ padding: '12px', overflowY: 'auto', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Card Orientation */}
      <SectionGroup title="Card Orientation">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {ORIENTATIONS.map(o => (
            <button
              key={o.id}
              onClick={() => updateLayout({ orientation: o.id })}
              style={{
                padding: '10px 8px',
                borderRadius: 9,
                border: `1.5px solid ${layout.orientation === o.id ? '#1B5E20' : '#E5E7EB'}`,
                backgroundColor: layout.orientation === o.id ? '#F0FDF4' : 'white',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ color: layout.orientation === o.id ? '#1B5E20' : '#6B7280', marginBottom: 4, display: 'flex', justifyContent: 'center' }}>
                {o.icon}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: layout.orientation === o.id ? '#1B5E20' : '#374151' }}>
                {o.label}
              </div>
              <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>
                {o.sub}
              </div>
            </button>
          ))}
        </div>
        <div style={{ marginTop: 8, padding: '8px 10px', backgroundColor: '#F9FAFB', borderRadius: 7, fontSize: 11, color: '#6B7280' }}>
          Card size: {CARD_DIMENSIONS[layout.orientation]?.width}px × {CARD_DIMENSIONS[layout.orientation]?.height}px
        </div>
      </SectionGroup>

      {/* Body Grid */}
      <SectionGroup title="Body Content Grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {GRIDS.map(g => (
            <button
              key={g.id}
              onClick={() => updateLayout({ grid: g.id })}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: `1.5px solid ${layout.grid === g.id ? '#1B5E20' : '#E5E7EB'}`,
                backgroundColor: layout.grid === g.id ? '#F0FDF4' : 'white',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transition: 'all 0.15s',
              }}
            >
              {/* Visual indicator */}
              <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
                {g.id === 'single' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[40, 32, 36].map((w, i) => (
                      <div key={i} style={{ width: w, height: 4, borderRadius: 2, backgroundColor: layout.grid === g.id ? '#86EFAC' : '#E5E7EB' }} />
                    ))}
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 3 }}>
                    {[0, 1].map(col => (
                      <div key={col} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {[20, 16].map((w, i) => (
                          <div key={i} style={{ width: w, height: 4, borderRadius: 2, backgroundColor: layout.grid === g.id ? '#86EFAC' : '#E5E7EB' }} />
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: layout.grid === g.id ? '#1B5E20' : '#374151' }}>
                  {g.label}
                </div>
                <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>{g.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </SectionGroup>

      {/* Spacing Presets */}
      <SectionGroup title="Spacing Preset">
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3, marginBottom: 12 }}>
          {SPACINGS.map(s => (
            <button
              key={s.id}
              onClick={() => setSpacing(s.id)}
              style={{
                flex: 1,
                height: 28,
                borderRadius: 5,
                border: 'none',
                background: layout.spacing === s.id ? 'white' : 'none',
                color: layout.spacing === s.id ? '#111827' : '#6B7280',
                fontSize: 11,
                fontWeight: layout.spacing === s.id ? 600 : 400,
                cursor: 'pointer',
                boxShadow: layout.spacing === s.id ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.15s',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <Label>Header Padding</Label>
        <SliderRow value={layout.padding.header} min={20} max={80} onChange={v => updateLayoutPadding({ header: v })} unit="px" />

        <Label>Body Padding</Label>
        <SliderRow value={layout.padding.body} min={20} max={80} onChange={v => updateLayoutPadding({ body: v })} unit="px" />

        <Label>Footer Padding</Label>
        <SliderRow value={layout.padding.footer} min={8} max={48} onChange={v => updateLayoutPadding({ footer: v })} unit="px" />
      </SectionGroup>

      <div style={{ padding: '10px 12px', backgroundColor: '#FFFBEB', borderRadius: 8, border: '1px solid #FDE68A', fontSize: 11, color: '#92400E' }}>
        💡 Use <strong>Content panel → Pair with next section</strong> to create two-column layouts within individual sections.
      </div>
    </div>
  )
}

function SliderRow({ value, min, max, onChange, unit }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ flex: 1, accentColor: '#1B5E20' }}
      />
      <span style={{ fontSize: 11, color: '#6B7280', minWidth: 36 }}>{value}{unit}</span>
    </div>
  )
}

function SectionGroup({ title, children }) {
  return (
    <div style={{ backgroundColor: 'white', borderRadius: 10, border: '1px solid #F3F4F6', padding: '10px 12px' }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 10 }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 500, color: '#6B7280', marginBottom: 4, marginTop: 6 }}>{children}</div>
}
