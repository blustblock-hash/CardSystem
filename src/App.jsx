import React, { useRef } from 'react'
import TopBar from './components/TopBar'
import LeftSidebar from './components/LeftSidebar'
import Canvas from './components/Canvas'
import RightPanel from './components/RightPanel'
import TemplateModal from './components/TemplateModal'
import useStore from './store'

export default function App() {
  const cardRef = useRef(null)
  const showTemplateModal = useStore(s => s.showTemplateModal)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top bar */}
      <TopBar />

      {/* Main 3-panel layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>
        {/* Left sidebar */}
        <LeftSidebar />

        {/* Center canvas */}
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
          <Canvas cardRef={cardRef} />
        </div>

        {/* Right panel */}
        <RightPanel cardRef={cardRef} />
      </div>

      {/* Template picker modal */}
      {showTemplateModal && <TemplateModal />}
    </div>
  )
}
