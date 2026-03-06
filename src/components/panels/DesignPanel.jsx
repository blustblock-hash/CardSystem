import React, { useState } from 'react'
import { Palette, Type, Layout, AlignLeft } from 'lucide-react'
import useStore from '../../store'
import { THEME_LIST } from '../../data/themes'

const FONT_FAMILIES = ['Inter', 'IBM Plex Sans', 'Playfair Display', 'Cairo', 'Tajawal', 'Noto Serif']
const HEADER_SHAPES = ['none', 'blob', 'wave', 'triangle', 'arch']
const SHAPE_LABELS = { none: 'None', blob: 'Blob', wave: 'Wave', triangle: 'Triangle', arch: 'Arch' }

export default function DesignPanel() {
  const { design, applyTheme, updateDesign, updateDesignColors, updateDesignTypography, updateDesignSections, updateDesignFooter } = useStore()

  return (
    <div style={{ padding: '12px', overflowY: 'auto', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Theme Presets */}
      <SectionGroup title={<><Palette size={11} style={{ marginRight: 4 }} />Theme Presets</>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {THEME_LIST.map(theme => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              isActive={design.theme === theme.id}
              onClick={() => applyTheme(theme.id)}
            />
          ))}
        </div>
      </SectionGroup>

      {/* Header Style */}
      <SectionGroup title="Header Style">
        <Label>Header Fill</Label>
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3, marginBottom: 8 }}>
          {['solid', 'gradient'].map(fill => (
            <ModeBtn
              key={fill}
              label={fill.charAt(0).toUpperCase() + fill.slice(1)}
              active={design.headerFill === fill}
              onClick={() => updateDesign({ headerFill: fill })}
            />
          ))}
        </div>

        <Label>Decorative Shape</Label>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
          {HEADER_SHAPES.map(shape => (
            <button
              key={shape}
              onClick={() => updateDesign({ headerShape: shape })}
              style={{
                padding: '4px 10px',
                borderRadius: 6,
                border: `1.5px solid ${design.headerShape === shape ? '#1B5E20' : '#E5E7EB'}`,
                backgroundColor: design.headerShape === shape ? '#F0FDF4' : 'white',
                color: design.headerShape === shape ? '#1B5E20' : '#6B7280',
                fontSize: 11,
                fontWeight: design.headerShape === shape ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              {SHAPE_LABELS[shape]}
            </button>
          ))}
        </div>

        <Label>Shape Opacity</Label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <input
            type="range"
            min={0}
            max={40}
            value={Math.round((design.headerShapeOpacity || 0) * 100)}
            onChange={e => updateDesign({ headerShapeOpacity: Number(e.target.value) / 100 })}
            style={{ flex: 1, accentColor: '#1B5E20' }}
          />
          <span style={{ fontSize: 11, color: '#6B7280', minWidth: 28 }}>
            {Math.round((design.headerShapeOpacity || 0) * 100)}%
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ flex: 1 }}>
            <Label>Show Category Label</Label>
            <Toggle checked={design.showCategoryLabel} onChange={v => updateDesign({ showCategoryLabel: v })} />
          </div>
          <div style={{ flex: 1 }}>
            <Label>Show Ref Code</Label>
            <Toggle checked={design.showReferenceCode} onChange={v => updateDesign({ showReferenceCode: v })} />
          </div>
        </div>

        <Label style={{ marginTop: 8 }}>Title Size</Label>
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3 }}>
          {['medium', 'large', 'extra-large'].map(sz => (
            <ModeBtn
              key={sz}
              label={sz === 'extra-large' ? 'XL' : sz.charAt(0).toUpperCase() + sz.slice(1)}
              active={design.titleSize === sz}
              onClick={() => updateDesign({ titleSize: sz })}
            />
          ))}
        </div>
      </SectionGroup>

      {/* Colors */}
      <SectionGroup title={<><Palette size={11} style={{ marginRight: 4 }} />Colors</>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <ColorRow
            label="Header BG"
            value={design.colors.headerBackground}
            onChange={v => updateDesignColors({ headerBackground: v })}
          />
          <ColorRow
            label="Header Text"
            value={design.colors.headerText}
            onChange={v => updateDesignColors({ headerText: v })}
          />
          <ColorRow
            label="Accent"
            value={design.colors.accent}
            onChange={v => updateDesignColors({ accent: v })}
          />
          <ColorRow
            label="Body BG"
            value={design.colors.bodyBackground}
            onChange={v => updateDesignColors({ bodyBackground: v })}
          />
          <ColorRow
            label="Body Text"
            value={design.colors.bodyText}
            onChange={v => updateDesignColors({ bodyText: v })}
          />
          <ColorRow
            label="Tag BG"
            value={design.colors.chipBackground}
            onChange={v => updateDesignColors({ chipBackground: v })}
          />
        </div>
      </SectionGroup>

      {/* Typography */}
      <SectionGroup title={<><Type size={11} style={{ marginRight: 4 }} />Typography</>}>
        <Label>Font Family</Label>
        <select
          value={design.typography.fontFamily}
          onChange={e => updateDesignTypography({ fontFamily: e.target.value })}
          style={selectStyle}
        >
          {FONT_FAMILIES.map(f => (
            <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>
          ))}
        </select>

        <Label>Font Scale</Label>
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3, marginBottom: 8 }}>
          {['compact', 'regular', 'large'].map(sz => (
            <ModeBtn
              key={sz}
              label={sz.charAt(0).toUpperCase() + sz.slice(1)}
              active={design.typography.fontSize === sz}
              onClick={() => updateDesignTypography({ fontSize: sz })}
            />
          ))}
        </div>

        <Label>Title Weight</Label>
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3, marginBottom: 8 }}>
          <ModeBtn label="Bold (700)" active={design.typography.titleWeight === 700} onClick={() => updateDesignTypography({ titleWeight: 700 })} />
          <ModeBtn label="Black (900)" active={design.typography.titleWeight === 900} onClick={() => updateDesignTypography({ titleWeight: 900 })} />
        </div>

        <Label>Body Line Height</Label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <input
            type="range"
            min={130}
            max={200}
            value={Math.round(design.typography.bodyLineHeight * 100)}
            onChange={e => updateDesignTypography({ bodyLineHeight: Number(e.target.value) / 100 })}
            style={{ flex: 1, accentColor: '#1B5E20' }}
          />
          <span style={{ fontSize: 11, color: '#6B7280', minWidth: 28 }}>{design.typography.bodyLineHeight.toFixed(1)}</span>
        </div>

        <Label>Section Label Spacing</Label>
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3, marginBottom: 8 }}>
          {[
            { val: '0.1em', label: 'Wide' },
            { val: '0.15em', label: 'Wider' },
            { val: '0.2em', label: 'Widest' },
          ].map(({ val, label }) => (
            <ModeBtn
              key={val}
              label={label}
              active={design.typography.labelLetterSpacing === val}
              onClick={() => updateDesignTypography({ labelLetterSpacing: val })}
            />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#374151' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <AlignLeft size={13} /> RTL Layout
          </span>
          <Toggle checked={design.rtl} onChange={v => updateDesign({ rtl: v })} />
        </div>
      </SectionGroup>

      {/* Section Styling */}
      <SectionGroup title="Section Styling">
        <Label>Section Spacing (px)</Label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <input
            type="range"
            min={12}
            max={56}
            value={design.sections.spacing}
            onChange={e => updateDesignSections({ spacing: Number(e.target.value) })}
            style={{ flex: 1, accentColor: '#1B5E20' }}
          />
          <span style={{ fontSize: 11, color: '#6B7280', minWidth: 28 }}>{design.sections.spacing}px</span>
        </div>

        <Label>Label Color (override)</Label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="color"
            value={design.sections.labelColor || design.colors.accent}
            onChange={e => updateDesignSections({ labelColor: e.target.value })}
            style={{ width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', border: 'none' }}
          />
          <button
            onClick={() => updateDesignSections({ labelColor: null })}
            style={{ fontSize: 11, color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Reset to accent
          </button>
        </div>
      </SectionGroup>

      {/* Footer */}
      <SectionGroup title="Footer">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: '#374151' }}>Show footer</span>
          <Toggle checked={design.footer.show} onChange={v => updateDesignFooter({ show: v })} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: '#374151' }}>Footer band</span>
          <Toggle checked={design.footer.showBand} onChange={v => updateDesignFooter({ showBand: v })} />
        </div>
      </SectionGroup>
    </div>
  )
}

function ThemeCard({ theme, isActive, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 10,
        overflow: 'hidden',
        cursor: 'pointer',
        border: isActive ? `2px solid ${theme.accent}` : '2px solid transparent',
        boxShadow: hovered ? '0 4px 12px rgba(0,0,0,0.12)' : '0 1px 4px rgba(0,0,0,0.08)',
        transform: hovered ? 'translateY(-1px)' : 'none',
        transition: 'all 0.15s',
      }}
    >
      {/* Gradient preview */}
      <div
        style={{
          height: 44,
          background: theme.previewGradient,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute',
          top: 6,
          left: 8,
          right: 8,
        }}>
          <div style={{ fontSize: 6, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.1em', marginBottom: 2 }}>CATEGORY</div>
          <div style={{ fontSize: 8, fontWeight: 700, color: 'white', lineHeight: 1.2 }}>Card Title</div>
        </div>
        {isActive && (
          <div style={{
            position: 'absolute',
            top: 4,
            right: 4,
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: theme.accent }} />
          </div>
        )}
      </div>
      {/* Name */}
      <div style={{
        padding: '5px 8px',
        backgroundColor: 'white',
        fontSize: 10,
        fontWeight: 600,
        color: '#374151',
      }}>
        {theme.name}
      </div>
    </div>
  )
}

function ColorRow({ label, value, onChange }) {
  return (
    <div>
      <Label>{label}</Label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          type="color"
          value={value?.startsWith('#') ? value : '#1B5E20'}
          onChange={e => onChange(e.target.value)}
          style={{ width: 28, height: 28, borderRadius: '50%', cursor: 'pointer', border: '2px solid #E5E7EB', padding: 0, flexShrink: 0 }}
        />
        <input
          type="text"
          value={value || ''}
          onChange={e => onChange(e.target.value)}
          style={{ ...inputStyle, flex: 1, fontSize: 11, fontFamily: 'monospace', marginBottom: 0, height: 28 }}
        />
      </div>
    </div>
  )
}

function SectionGroup({ title, children }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: 10,
      border: '1px solid #F3F4F6',
      padding: '10px 12px',
    }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 500, color: '#6B7280', marginBottom: 4, marginTop: 6 }}>{children}</div>
}

function ModeBtn({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        height: 26,
        borderRadius: 5,
        border: 'none',
        background: active ? 'white' : 'none',
        color: active ? '#111827' : '#6B7280',
        fontSize: 11,
        fontWeight: active ? 600 : 400,
        cursor: 'pointer',
        boxShadow: active ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.15s',
      }}
    >
      {label}
    </button>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 34,
        height: 18,
        borderRadius: 9,
        backgroundColor: checked ? '#16A34A' : '#D1D5DB',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background 0.2s',
        flexShrink: 0,
      }}
    >
      <div style={{
        width: 14, height: 14, borderRadius: '50%', backgroundColor: 'white',
        position: 'absolute', top: 2, left: checked ? 18 : 2, transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </div>
  )
}

const inputStyle = {
  width: '100%',
  height: 32,
  padding: '0 10px',
  fontSize: 12,
  borderRadius: 7,
  border: '1px solid #E5E7EB',
  backgroundColor: 'white',
  color: '#111827',
  outline: 'none',
  fontFamily: 'Inter, system-ui',
}

const selectStyle = {
  ...inputStyle,
  cursor: 'pointer',
  marginBottom: 4,
}
