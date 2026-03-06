import React, { useState } from 'react'
import { Plus, GripVertical, Eye, EyeOff, Trash2, List, Type, Tag, Columns, ChevronDown, ChevronUp, BarChart2 } from 'lucide-react'
import useStore from '../../store'
import { nanoid } from '../../lib/utils'

function SectionEditor({ section, index, total, onMove }) {
  const { updateSection, removeSection } = useStore()
  const [collapsed, setCollapsed] = useState(false)
  const [dragging, setDragging] = useState(false)

  const updateBullet = (i, val) => {
    const bullets = [...(section.bullets || [''])]
    bullets[i] = val
    updateSection(section.id, { bullets })
  }

  const addBullet = () => updateSection(section.id, { bullets: [...(section.bullets || []), ''] })
  const removeBullet = (i) => {
    const bullets = section.bullets.filter((_, idx) => idx !== i)
    updateSection(section.id, { bullets: bullets.length ? bullets : [''] })
  }

  const addChip = (val) => {
    if (!val.trim()) return
    updateSection(section.id, { chips: [...(section.chips || []), val.trim()] })
  }
  const removeChip = (i) => updateSection(section.id, { chips: section.chips.filter((_, idx) => idx !== i) })

  return (
    <div
      style={{
        border: '1px solid #E5E7EB',
        borderRadius: 10,
        marginBottom: 8,
        backgroundColor: 'white',
        overflow: 'hidden',
        opacity: section.isVisible ? 1 : 0.5,
      }}
    >
      {/* Section header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: '8px 10px',
          backgroundColor: '#F9FAFB',
          cursor: 'pointer',
        }}
        onClick={() => setCollapsed(!collapsed)}
      >
        <div style={{ cursor: 'grab', color: '#9CA3AF', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
          <GripVertical size={14} />
        </div>

        <div style={{ flex: 1, fontSize: 11, fontWeight: 600, color: '#374151', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {section.label || 'Section'}
        </div>

        <div style={{ display: 'flex', gap: 2 }}>
          {/* Move up/down */}
          {index > 0 && (
            <IconBtn onClick={e => { e.stopPropagation(); onMove(index, index - 1) }} title="Move up">
              <ChevronUp size={12} />
            </IconBtn>
          )}
          {index < total - 1 && (
            <IconBtn onClick={e => { e.stopPropagation(); onMove(index, index + 1) }} title="Move down">
              <ChevronDown size={12} />
            </IconBtn>
          )}

          {/* Visibility toggle */}
          <IconBtn
            onClick={e => { e.stopPropagation(); updateSection(section.id, { isVisible: !section.isVisible }) }}
            title={section.isVisible ? 'Hide' : 'Show'}
            color={section.isVisible ? '#6B7280' : '#9CA3AF'}
          >
            {section.isVisible ? <Eye size={13} /> : <EyeOff size={13} />}
          </IconBtn>

          {/* Delete */}
          <IconBtn
            onClick={e => { e.stopPropagation(); removeSection(section.id) }}
            title="Delete section"
            color="#EF4444"
          >
            <Trash2 size={12} />
          </IconBtn>

          {/* Collapse */}
          <IconBtn onClick={e => { e.stopPropagation(); setCollapsed(!collapsed) }}>
            {collapsed ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
          </IconBtn>
        </div>
      </div>

      {!collapsed && (
        <div style={{ padding: '10px 12px' }}>
          {/* Label */}
          <div style={{ marginBottom: 10 }}>
            <Label>Section Label</Label>
            <input
              value={section.label}
              onChange={e => updateSection(section.id, { label: e.target.value })}
              style={inputStyle}
              placeholder="e.g. RATIONALE"
            />
          </div>

          {/* Content mode tabs */}
          <div style={{ marginBottom: 10 }}>
            <Label>Content Type</Label>
            <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3 }}>
              {[
                { mode: 'paragraph', icon: <Type size={11} />, label: 'Text' },
                { mode: 'bullets', icon: <List size={11} />, label: 'Bullets' },
                { mode: 'chips', icon: <Tag size={11} />, label: 'Tags' },
              ].map(({ mode, icon, label }) => (
                <button
                  key={mode}
                  onClick={() => updateSection(section.id, { contentMode: mode })}
                  style={{
                    flex: 1,
                    height: 26,
                    borderRadius: 5,
                    border: 'none',
                    background: section.contentMode === mode ? 'white' : 'none',
                    color: section.contentMode === mode ? '#111827' : '#6B7280',
                    fontSize: 11,
                    fontWeight: section.contentMode === mode ? 600 : 400,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    boxShadow: section.contentMode === mode ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                    transition: 'all 0.15s',
                  }}
                >
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {section.contentMode === 'paragraph' && (
            <textarea
              value={section.content || ''}
              onChange={e => updateSection(section.id, { content: e.target.value })}
              rows={3}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
              placeholder="Enter section content..."
            />
          )}

          {section.contentMode === 'bullets' && (
            <div>
              {(section.bullets || ['']).map((bullet, i) => (
                <div key={i} style={{ display: 'flex', gap: 5, marginBottom: 5 }}>
                  <span style={{ paddingTop: 7, color: '#9CA3AF', fontSize: 12 }}>•</span>
                  <input
                    value={bullet}
                    onChange={e => updateBullet(i, e.target.value)}
                    style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
                    placeholder={`Bullet ${i + 1}`}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addBullet() } }}
                  />
                  {section.bullets.length > 1 && (
                    <IconBtn onClick={() => removeBullet(i)} color="#EF4444">
                      <Trash2 size={11} />
                    </IconBtn>
                  )}
                </div>
              ))}
              <button
                onClick={addBullet}
                style={{ fontSize: 11, color: '#16A34A', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', display: 'flex', alignItems: 'center', gap: 4 }}
              >
                <Plus size={11} /> Add bullet
              </button>
            </div>
          )}

          {section.contentMode === 'chips' && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                {(section.chips || []).map((chip, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: '#F0F7F0',
                      color: '#2E7D32',
                      fontSize: 11,
                      fontWeight: 500,
                      padding: '3px 8px 3px 10px',
                      borderRadius: 6,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    {chip}
                    <button onClick={() => removeChip(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 0, lineHeight: 1 }}>
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <ChipInput onAdd={addChip} />
            </div>
          )}

          {/* Two-column toggle */}
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#6B7280' }}>
              <Columns size={12} />
              Pair with next section
            </div>
            <Toggle
              checked={section.isTwoColumnLeft}
              onChange={val => updateSection(section.id, { isTwoColumnLeft: val })}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function ChipInput({ onAdd }) {
  const [val, setVal] = useState('')
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      <input
        value={val}
        onChange={e => setVal(e.target.value)}
        style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
        placeholder="Add tag..."
        onKeyDown={e => { if (e.key === 'Enter') { onAdd(val); setVal('') } }}
      />
      <button
        onClick={() => { onAdd(val); setVal('') }}
        style={{ height: 32, padding: '0 10px', borderRadius: 6, border: 'none', backgroundColor: '#1B5E20', color: 'white', fontSize: 11, cursor: 'pointer' }}
      >
        Add
      </button>
    </div>
  )
}

export default function ContentPanel() {
  const { card, updateCard, updateSection, updateFooter, addSection, reorderSections, addKPI, updateKPI, removeKPI } = useStore()

  return (
    <div style={{ padding: '12px 12px', overflowY: 'auto', height: '100%' }}>

      {/* Card Identity */}
      <SectionGroup title="Card Identity">
        <Label>Card Title *</Label>
        <input
          value={card.title || ''}
          onChange={e => updateCard({ title: e.target.value })}
          style={{ ...inputStyle, fontSize: 13, fontWeight: 600 }}
          placeholder="Enter a compelling title..."
        />

        <Label>Subtitle / Classification</Label>
        <input
          value={card.subtitle || ''}
          onChange={e => updateCard({ subtitle: e.target.value })}
          style={inputStyle}
          placeholder="Optional subtitle"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div>
            <Label>Category Label</Label>
            <input
              value={card.categoryLabel || ''}
              onChange={e => updateCard({ categoryLabel: e.target.value })}
              style={inputStyle}
              placeholder="e.g. POLICY BRIEF"
            />
          </div>
          <div>
            <Label>Reference Code</Label>
            <input
              value={card.referenceCode || ''}
              onChange={e => updateCard({ referenceCode: e.target.value })}
              style={inputStyle}
              placeholder="e.g. PA-1.1-3"
            />
          </div>
        </div>
      </SectionGroup>

      {/* KPI Metrics (for KPI dashboard) */}
      {card.type === 'kpi-dashboard' && (
        <SectionGroup title={<><BarChart2 size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />KPI Metrics</>}>
          {(card.kpiMetrics || []).map(kpi => (
            <div key={kpi.id} style={{ border: '1px solid #E5E7EB', borderRadius: 8, padding: '8px 10px', marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 6 }}>
                <div>
                  <Label>Value</Label>
                  <input value={kpi.value} onChange={e => updateKPI(kpi.id, { value: e.target.value })} style={inputStyle} placeholder="94%" />
                </div>
                <div>
                  <Label>Label</Label>
                  <input value={kpi.label} onChange={e => updateKPI(kpi.id, { label: e.target.value })} style={inputStyle} placeholder="Goal Achievement" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 6, alignItems: 'flex-end' }}>
                <div>
                  <Label>Change</Label>
                  <input value={kpi.change || ''} onChange={e => updateKPI(kpi.id, { change: e.target.value })} style={inputStyle} placeholder="+3%" />
                </div>
                <div>
                  <Label>Trend</Label>
                  <select value={kpi.trend || 'neutral'} onChange={e => updateKPI(kpi.id, { trend: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="up">↑ Up</option>
                    <option value="down">↓ Down</option>
                    <option value="neutral">→ Neutral</option>
                  </select>
                </div>
                <IconBtn onClick={() => removeKPI(kpi.id)} color="#EF4444"><Trash2 size={13} /></IconBtn>
              </div>
            </div>
          ))}
          {(card.kpiMetrics || []).length < 6 && (
            <button onClick={addKPI} style={{ width: '100%', height: 32, borderRadius: 7, border: '1.5px dashed #D1D5DB', background: 'none', color: '#6B7280', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
              <Plus size={12} /> Add KPI Metric
            </button>
          )}
        </SectionGroup>
      )}

      {/* Sections */}
      <SectionGroup
        title="Content Sections"
        action={
          <button
            onClick={addSection}
            style={{ background: 'none', border: 'none', color: '#16A34A', fontSize: 11, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}
          >
            <Plus size={12} /> Add
          </button>
        }
      >
        {card.sections.map((section, index) => (
          <SectionEditor
            key={section.id}
            section={section}
            index={index}
            total={card.sections.length}
            onMove={reorderSections}
          />
        ))}
        {card.sections.length === 0 && (
          <div style={{ textAlign: 'center', padding: '16px', color: '#9CA3AF', fontSize: 12 }}>
            No sections yet. Click Add to create one.
          </div>
        )}
      </SectionGroup>

      {/* Footer */}
      <SectionGroup title="Footer">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div>
            <Label>Institution Name</Label>
            <input
              value={card.footer?.institutionName || ''}
              onChange={e => updateFooter({ institutionName: e.target.value })}
              style={inputStyle}
              placeholder="e.g. Ministry of Planning"
            />
          </div>
          <div>
            <Label>Date</Label>
            <input
              value={card.footer?.date || ''}
              onChange={e => updateFooter({ date: e.target.value })}
              style={inputStyle}
            />
          </div>
        </div>

        <Label>Classification Badge</Label>
        <input
          value={card.footer?.classificationBadge || ''}
          onChange={e => updateFooter({ classificationBadge: e.target.value })}
          style={inputStyle}
          placeholder="e.g. CONFIDENTIAL"
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
          {[
            { key: 'showInstitution', label: 'Show institution name' },
            { key: 'showDate', label: 'Show date' },
            { key: 'showClassification', label: 'Show classification badge' },
          ].map(({ key, label }) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#374151' }}>
              {label}
              <Toggle
                checked={!!card.footer?.[key]}
                onChange={val => updateFooter({ [key]: val })}
              />
            </div>
          ))}
        </div>
      </SectionGroup>
    </div>
  )
}

function SectionGroup({ title, children, action }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {title}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}

function Label({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 500, color: '#6B7280', marginBottom: 4, marginTop: 6 }}>
      {children}
    </div>
  )
}

function IconBtn({ children, onClick, title, color = '#6B7280' }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      title={title}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 26,
        height: 26,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
        border: 'none',
        background: hovered ? '#F3F4F6' : 'none',
        color,
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {children}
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
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          backgroundColor: 'white',
          position: 'absolute',
          top: 2,
          left: checked ? 18 : 2,
          transition: 'left 0.2s',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      />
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
  marginBottom: 2,
  fontFamily: 'Inter, system-ui',
  transition: 'border-color 0.15s',
}
