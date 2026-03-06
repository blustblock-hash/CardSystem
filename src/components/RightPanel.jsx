import React from 'react'
import { FileText, Palette, Layout, Download } from 'lucide-react'
import useStore from '../store'
import ContentPanel from './panels/ContentPanel'
import DesignPanel from './panels/DesignPanel'
import LayoutPanel from './panels/LayoutPanel'
import ExportPanel from './panels/ExportPanel'

const TABS = [
  { id: 'content', icon: <FileText size={13} />, label: 'Content' },
  { id: 'design', icon: <Palette size={13} />, label: 'Design' },
  { id: 'layout', icon: <Layout size={13} />, label: 'Layout' },
  { id: 'export', icon: <Download size={13} />, label: 'Export' },
]

export default function RightPanel({ cardRef }) {
  const { activePanel, setActivePanel } = useStore()

  return (
    <div
      style={{
        width: 320,
        backgroundColor: '#F8F9FA',
        borderLeft: '1px solid #E5E7EB',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        flexShrink: 0,
      }}
    >
      {/* Tab bar */}
      <div
        style={{
          display: 'flex',
          backgroundColor: 'white',
          borderBottom: '1px solid #E5E7EB',
          padding: '6px 8px 0',
          gap: 2,
        }}
      >
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActivePanel(tab.id)}
            style={{
              flex: 1,
              height: 36,
              borderRadius: '7px 7px 0 0',
              border: 'none',
              borderBottom: activePanel === tab.id ? '2px solid #1B5E20' : '2px solid transparent',
              backgroundColor: activePanel === tab.id ? '#F0FDF4' : 'transparent',
              color: activePanel === tab.id ? '#1B5E20' : '#6B7280',
              fontSize: 11,
              fontWeight: activePanel === tab.id ? 700 : 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              transition: 'all 0.15s',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div style={{ flex: 1, overflow: 'hidden', minHeight: 0 }}>
        {activePanel === 'content' && <ContentPanel />}
        {activePanel === 'design' && <DesignPanel />}
        {activePanel === 'layout' && <LayoutPanel />}
        {activePanel === 'export' && <ExportPanel cardRef={cardRef} />}
      </div>
    </div>
  )
}
