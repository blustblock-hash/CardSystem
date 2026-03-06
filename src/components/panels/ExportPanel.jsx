import React, { useState, useEffect } from 'react'
import { Download, Image, FileText, Presentation, Copy, Check, AlertCircle } from 'lucide-react'
import useStore from '../../store'
import { exportPNG, exportPDF, exportPPTX, copyToClipboard, getPreviewDataURL } from '../../lib/export'

export default function ExportPanel({ cardRef }) {
  const { card, layout } = useStore()
  const [loading, setLoading] = useState(null)
  const [done, setDone] = useState(null)
  const [error, setError] = useState(null)
  const [pngScale, setPngScale] = useState(2)
  const [transparent, setTransparent] = useState(false)
  const [addBleed, setAddBleed] = useState(false)
  const [watermark, setWatermark] = useState(false)
  const [preview, setPreview] = useState(null)

  const filename = card.title?.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'executive-card'

  useEffect(() => {
    let timer
    if (done) {
      timer = setTimeout(() => setDone(null), 3000)
    }
    return () => clearTimeout(timer)
  }, [done])

  const getElement = () => {
    if (cardRef?.current) return cardRef.current
    return document.querySelector('.card-export-root')
  }

  const run = async (action, key) => {
    const el = getElement()
    if (!el) { setError('Card element not found'); return }
    setLoading(key)
    setError(null)
    try {
      await action(el)
      setDone(key)
    } catch (e) {
      console.error(e)
      setError(e.message || 'Export failed')
    } finally {
      setLoading(null)
    }
  }

  const handlePreview = async () => {
    const el = getElement()
    if (!el) return
    const url = await getPreviewDataURL(el)
    setPreview(url)
  }

  useEffect(() => {
    const t = setTimeout(handlePreview, 500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{ padding: '12px', overflowY: 'auto', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Preview */}
      {preview && (
        <div style={{ backgroundColor: 'white', borderRadius: 10, border: '1px solid #F3F4F6', padding: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 8 }}>
            Export Preview
          </div>
          <div style={{ borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <img src={preview} alt="Card preview" style={{ width: '100%', display: 'block' }} />
          </div>
          <button onClick={handlePreview} style={{ marginTop: 6, fontSize: 11, color: '#6B7280', background: 'none', border: 'none', cursor: 'pointer' }}>
            ↺ Refresh preview
          </button>
        </div>
      )}

      {/* PNG Export */}
      <SectionGroup title={<><Image size={12} style={{ marginRight: 4 }} />PNG Export</>}>
        <Label>Resolution Scale</Label>
        <div style={{ display: 'flex', gap: 4, backgroundColor: '#F3F4F6', borderRadius: 7, padding: 3, marginBottom: 10 }}>
          {[2, 3, 4].map(s => (
            <ModeBtn
              key={s}
              label={`${s}x`}
              sub={s === 2 ? '~HD' : s === 3 ? '~2K' : '~4K'}
              active={pngScale === s}
              onClick={() => setPngScale(s)}
            />
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
          <ToggleRow label="Transparent background" checked={transparent} onChange={setTransparent} />
          <ToggleRow label="Add watermark" checked={watermark} onChange={setWatermark} />
        </div>

        <ExportButton
          icon={<Download size={14} />}
          label="Export PNG"
          loading={loading === 'png'}
          done={done === 'png'}
          onClick={() => run(el => exportPNG(el, { scale: pngScale, transparent, filename }), 'png')}
          color="#1B5E20"
        />
      </SectionGroup>

      {/* PDF Export */}
      <SectionGroup title={<><FileText size={12} style={{ marginRight: 4 }} />PDF Export</>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
          <ToggleRow label="Include 3mm bleed" checked={addBleed} onChange={setAddBleed} />
        </div>
        <ExportButton
          icon={<Download size={14} />}
          label="Export PDF"
          loading={loading === 'pdf'}
          done={done === 'pdf'}
          onClick={() => run(el => exportPDF(el, { orientation: layout.orientation, filename, bleed: addBleed }), 'pdf')}
          color="#1565C0"
        />
      </SectionGroup>

      {/* PPTX Export */}
      <SectionGroup title={<><Presentation size={12} style={{ marginRight: 4 }} />PowerPoint</>}>
        <p style={{ fontSize: 11, color: '#6B7280', marginBottom: 8, lineHeight: 1.5 }}>
          Export as an editable PowerPoint slide (.pptx) — the card is embedded as a high-quality image.
        </p>
        <ExportButton
          icon={<Download size={14} />}
          label="Export PPTX"
          loading={loading === 'pptx'}
          done={done === 'pptx'}
          onClick={() => run(el => exportPPTX(el, { filename }), 'pptx')}
          color="#C2410C"
        />
      </SectionGroup>

      {/* Clipboard */}
      <SectionGroup title="Quick Actions">
        <ExportButton
          icon={done === 'copy' ? <Check size={14} /> : <Copy size={14} />}
          label={done === 'copy' ? 'Copied!' : 'Copy to Clipboard'}
          loading={loading === 'copy'}
          done={done === 'copy'}
          onClick={() => run(el => copyToClipboard(el), 'copy')}
          color="#7C3AED"
          outline
        />
      </SectionGroup>

      {error && (
        <div style={{
          padding: '10px 12px',
          backgroundColor: '#FEF2F2',
          border: '1px solid #FCA5A5',
          borderRadius: 8,
          fontSize: 11,
          color: '#DC2626',
          display: 'flex',
          gap: 8,
          alignItems: 'flex-start',
        }}>
          <AlertCircle size={13} style={{ flexShrink: 0, marginTop: 1 }} />
          {error}
        </div>
      )}

      <div style={{ padding: '10px 12px', backgroundColor: '#F9FAFB', borderRadius: 8, fontSize: 10, color: '#9CA3AF', lineHeight: 1.5 }}>
        💡 Cards export at the exact size shown in the canvas, at the selected scale multiplier. For best print quality, use 3x or 4x.
      </div>
    </div>
  )
}

function ExportButton({ icon, label, loading, done, onClick, color, outline }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        width: '100%',
        height: 36,
        borderRadius: 8,
        border: outline ? `1.5px solid ${color}` : 'none',
        background: outline ? 'white' : loading ? '#E5E7EB' : done ? '#16A34A' : color,
        color: outline ? color : 'white',
        fontSize: 12,
        fontWeight: 600,
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        transition: 'all 0.2s',
        opacity: loading ? 0.7 : 1,
      }}
    >
      {loading ? (
        <span style={{ fontSize: 12 }}>Exporting…</span>
      ) : (
        <>{icon} {label}</>
      )}
    </button>
  )
}

function SectionGroup({ title, children }) {
  return (
    <div style={{ backgroundColor: 'white', borderRadius: 10, border: '1px solid #F3F4F6', padding: '10px 12px' }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 500, color: '#6B7280', marginBottom: 4 }}>{children}</div>
}

function ModeBtn({ label, sub, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        height: 36,
        borderRadius: 5,
        border: 'none',
        background: active ? 'white' : 'none',
        color: active ? '#111827' : '#6B7280',
        fontSize: 11,
        fontWeight: active ? 600 : 400,
        cursor: 'pointer',
        boxShadow: active ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.15s',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
      }}
    >
      {label}
      {sub && <span style={{ fontSize: 9, opacity: 0.6 }}>{sub}</span>}
    </button>
  )
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#374151' }}>
      {label}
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
        }}
      >
        <div style={{
          width: 14, height: 14, borderRadius: '50%', backgroundColor: 'white',
          position: 'absolute', top: 2, left: checked ? 18 : 2, transition: 'left 0.2s',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }} />
      </div>
    </div>
  )
}
