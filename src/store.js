import { create } from 'zustand'
import { nanoid } from './lib/utils'
import { TEMPLATES } from './data/templates'
import { THEMES } from './data/themes'

const MAX_HISTORY = 20

const DEFAULT_DESIGN = {
  theme: 'policy-green',
  headerFill: 'solid',
  headerShape: 'blob',
  headerShapeOpacity: 0.18,
  logoPosition: 'header-right',
  titleSize: 'large',
  showCategoryLabel: true,
  showReferenceCode: true,
  colors: {
    headerBackground: '#1B5E20',
    headerText: '#FFFFFF',
    accent: '#4CAF50',
    bodyBackground: '#FFFFFF',
    bodyText: '#1A1A2E',
    chipBackground: '#F0F7F0',
    chipText: '#2E7D32',
    footerText: '#9E9E9E',
  },
  typography: {
    fontFamily: 'Inter',
    fontSize: 'regular',
    titleWeight: 700,
    bodyLineHeight: 1.7,
    labelLetterSpacing: '0.15em',
  },
  sections: {
    spacing: 28,
    labelStyle: 'uppercase',
    labelColor: null,
  },
  footer: {
    show: true,
    textColor: '#9E9E9E',
    showBand: false,
  },
  rtl: false,
}

const DEFAULT_LAYOUT = {
  orientation: 'portrait-a4',
  grid: 'single',
  spacing: 'balanced',
  padding: { header: 40, body: 40, footer: 24 },
}

function applyThemeToDesign(theme, design) {
  return {
    ...design,
    theme: theme.id,
    headerShape: theme.headerShape,
    colors: {
      ...design.colors,
      headerBackground: theme.headerBackground,
      headerText: theme.headerText,
      accent: theme.accent,
      bodyBackground: theme.bodyBackground,
      bodyText: theme.bodyText,
      chipBackground: theme.chipBackground,
      chipText: theme.chipText,
      footerText: theme.footerText,
    },
  }
}

function makeCardFromTemplate(templateId) {
  const tpl = TEMPLATES[templateId]
  if (!tpl) return makeCardFromTemplate('policy-brief')
  const theme = THEMES[tpl.defaultTheme] || THEMES['policy-green']
  return {
    id: nanoid(),
    type: templateId,
    title: tpl.defaultCard.title,
    subtitle: tpl.defaultCard.subtitle,
    referenceCode: tpl.defaultCard.referenceCode,
    categoryLabel: tpl.defaultCard.categoryLabel,
    sections: tpl.defaultCard.sections.map(s => ({ ...s, id: nanoid() })),
    footer: { ...tpl.defaultCard.footer },
    logo: null,
    kpiMetrics: tpl.defaultCard.kpiMetrics.map(k => ({ ...k, id: nanoid() })),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem('ecs-state')
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function getSavedCards() {
  try {
    const raw = localStorage.getItem('ecs-saved-cards')
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

const initialCard = makeCardFromTemplate('policy-brief')
const initialTheme = THEMES['policy-green']

const useStore = create((set, get) => ({
  // Current card
  card: initialCard,

  // Design settings
  design: applyThemeToDesign(initialTheme, DEFAULT_DESIGN),

  // Layout settings
  layout: DEFAULT_LAYOUT,

  // Saved cards library
  savedCards: getSavedCards(),

  // History for undo/redo
  history: [],
  historyIndex: -1,

  // UI state
  zoom: 75,
  activePanel: 'content',
  showTemplateModal: false,
  saveStatus: 'saved', // 'saved' | 'saving' | 'unsaved'
  isPresenting: false,

  // ---- History helpers ----
  _snapshot() {
    const { card, design, layout } = get()
    return { card: JSON.parse(JSON.stringify(card)), design: JSON.parse(JSON.stringify(design)), layout: JSON.parse(JSON.stringify(layout)) }
  },

  _pushHistory() {
    const snap = get()._snapshot()
    set(s => {
      const trimmed = s.history.slice(0, s.historyIndex + 1)
      const next = [...trimmed, snap].slice(-MAX_HISTORY)
      return { history: next, historyIndex: next.length - 1 }
    })
  },

  undo() {
    const { history, historyIndex } = get()
    if (historyIndex <= 0) return
    const prev = history[historyIndex - 1]
    set({ ...prev, historyIndex: historyIndex - 1 })
  },

  redo() {
    const { history, historyIndex } = get()
    if (historyIndex >= history.length - 1) return
    const next = history[historyIndex + 1]
    set({ ...next, historyIndex: historyIndex + 1 })
  },

  // ---- Card mutations ----
  updateCard(updates) {
    get()._pushHistory()
    set(s => ({ card: { ...s.card, ...updates, updatedAt: Date.now() } }))
  },

  updateSection(sectionId, updates) {
    get()._pushHistory()
    set(s => ({
      card: {
        ...s.card,
        sections: s.card.sections.map(sec =>
          sec.id === sectionId ? { ...sec, ...updates } : sec
        ),
        updatedAt: Date.now(),
      },
    }))
  },

  addSection() {
    get()._pushHistory()
    const newSection = {
      id: nanoid(),
      label: 'NEW SECTION',
      content: '',
      isVisible: true,
      contentMode: 'paragraph',
      bullets: [''],
      chips: [],
      isTwoColumnLeft: false,
      twoColumnPartner: null,
      showLabel: true,
    }
    set(s => ({
      card: {
        ...s.card,
        sections: [...s.card.sections, newSection],
        updatedAt: Date.now(),
      },
    }))
  },

  removeSection(sectionId) {
    get()._pushHistory()
    set(s => ({
      card: {
        ...s.card,
        sections: s.card.sections.filter(sec => sec.id !== sectionId),
        updatedAt: Date.now(),
      },
    }))
  },

  reorderSections(fromIndex, toIndex) {
    get()._pushHistory()
    set(s => {
      const secs = [...s.card.sections]
      const [moved] = secs.splice(fromIndex, 1)
      secs.splice(toIndex, 0, moved)
      return { card: { ...s.card, sections: secs, updatedAt: Date.now() } }
    })
  },

  updateFooter(updates) {
    get()._pushHistory()
    set(s => ({
      card: {
        ...s.card,
        footer: { ...s.card.footer, ...updates },
        updatedAt: Date.now(),
      },
    }))
  },

  updateKPI(kpiId, updates) {
    set(s => ({
      card: {
        ...s.card,
        kpiMetrics: s.card.kpiMetrics.map(k => k.id === kpiId ? { ...k, ...updates } : k),
      },
    }))
  },

  addKPI() {
    set(s => ({
      card: {
        ...s.card,
        kpiMetrics: [...s.card.kpiMetrics, { id: nanoid(), value: '0', label: 'Metric', trend: 'neutral', change: '', color: s.design.colors.accent }],
      },
    }))
  },

  removeKPI(kpiId) {
    set(s => ({
      card: { ...s.card, kpiMetrics: s.card.kpiMetrics.filter(k => k.id !== kpiId) },
    }))
  },

  // ---- Design mutations ----
  updateDesign(updates) {
    set(s => ({ design: { ...s.design, ...updates } }))
  },

  updateDesignColors(colorUpdates) {
    set(s => ({ design: { ...s.design, colors: { ...s.design.colors, ...colorUpdates } } }))
  },

  updateDesignTypography(typUpdates) {
    set(s => ({ design: { ...s.design, typography: { ...s.design.typography, ...typUpdates } } }))
  },

  updateDesignSections(secUpdates) {
    set(s => ({ design: { ...s.design, sections: { ...s.design.sections, ...secUpdates } } }))
  },

  updateDesignFooter(footerUpdates) {
    set(s => ({ design: { ...s.design, footer: { ...s.design.footer, ...footerUpdates } } }))
  },

  applyTheme(themeId) {
    const theme = THEMES[themeId]
    if (!theme) return
    set(s => ({
      design: applyThemeToDesign(theme, s.design),
    }))
  },

  // ---- Layout mutations ----
  updateLayout(updates) {
    set(s => ({ layout: { ...s.layout, ...updates } }))
  },

  updateLayoutPadding(paddingUpdates) {
    set(s => ({ layout: { ...s.layout, padding: { ...s.layout.padding, ...paddingUpdates } } }))
  },

  // ---- Saved cards ----
  saveCurrentCard() {
    const { card, design, layout, savedCards } = get()
    const cardData = { card: JSON.parse(JSON.stringify(card)), design: JSON.parse(JSON.stringify(design)), layout: JSON.parse(JSON.stringify(layout)) }
    const existing = savedCards.findIndex(c => c.card.id === card.id)
    let updated
    if (existing >= 0) {
      updated = savedCards.map((c, i) => i === existing ? cardData : c)
    } else {
      updated = [cardData, ...savedCards]
    }
    localStorage.setItem('ecs-saved-cards', JSON.stringify(updated))
    set({ savedCards: updated, saveStatus: 'saved' })
  },

  loadCard(cardId) {
    const { savedCards } = get()
    const found = savedCards.find(c => c.card.id === cardId)
    if (!found) return
    set({ card: found.card, design: found.design, layout: found.layout, history: [], historyIndex: -1 })
  },

  deleteCard(cardId) {
    set(s => {
      const updated = s.savedCards.filter(c => c.card.id !== cardId)
      localStorage.setItem('ecs-saved-cards', JSON.stringify(updated))
      return { savedCards: updated }
    })
  },

  duplicateCard(cardId) {
    const { savedCards } = get()
    const found = savedCards.find(c => c.card.id === cardId)
    if (!found) return
    const dup = { ...found, card: { ...found.card, id: nanoid(), title: found.card.title + ' (Copy)', createdAt: Date.now() } }
    const updated = [dup, ...savedCards]
    localStorage.setItem('ecs-saved-cards', JSON.stringify(updated))
    set({ savedCards: updated })
  },

  newCardFromTemplate(templateId) {
    const tpl = TEMPLATES[templateId]
    if (!tpl) return
    const newCard = makeCardFromTemplate(templateId)
    const theme = THEMES[tpl.defaultTheme] || THEMES['policy-green']
    const newDesign = applyThemeToDesign(theme, DEFAULT_DESIGN)
    newDesign.headerShape = theme.headerShape
    set({
      card: newCard,
      design: newDesign,
      layout: { ...DEFAULT_LAYOUT },
      history: [],
      historyIndex: -1,
      showTemplateModal: false,
    })
  },

  // ---- UI ----
  setZoom(zoom) { set({ zoom }) },
  setActivePanel(panel) { set({ activePanel: panel }) },
  setShowTemplateModal(show) { set({ showTemplateModal: show }) },
  setSaveStatus(status) { set({ saveStatus: status }) },
  setIsPresenting(val) { set({ isPresenting: val }) },
}))

// Auto-save every 2s
let saveTimer = null
useStore.subscribe((state) => {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    try {
      useStore.getState().saveCurrentCard()
    } catch {}
  }, 2000)
})

export default useStore
