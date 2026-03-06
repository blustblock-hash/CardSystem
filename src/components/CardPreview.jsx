import React from 'react'
import { DecorativeShape } from './shapes'
import { CARD_DIMENSIONS } from '../data/templates'
import { isGradient } from '../lib/utils'

const FONT_SIZE_SCALE = { compact: 0.88, regular: 1, large: 1.12 }

function HeaderBand({ card, design, layout, dims }) {
  const { colors, typography, headerShape, headerShapeOpacity, showCategoryLabel, showReferenceCode, titleSize } = design
  const bg = colors.headerBackground
  const px = layout.padding.header
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1

  const titleFontSize = titleSize === 'extra-large' ? 36 : titleSize === 'medium' ? 24 : 30
  const scaledTitle = Math.round(titleFontSize * fontScale)

  return (
    <div
      style={{
        background: bg,
        padding: `${px * 0.8}px ${px}px ${px}px`,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Decorative shape */}
      <DecorativeShape shape={headerShape} color={colors.headerText} opacity={headerShapeOpacity} />

      {/* Top row: category + reference code */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {showCategoryLabel && card.categoryLabel && (
          <span
            style={{
              fontFamily: typography.fontFamily + ', system-ui, sans-serif',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: colors.headerText,
              opacity: 0.85,
            }}
          >
            {card.categoryLabel}
          </span>
        )}
        {showReferenceCode && card.referenceCode && (
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 10,
              fontWeight: 500,
              color: colors.headerText,
              opacity: 0.7,
              backgroundColor: `rgba(255,255,255,0.15)`,
              borderRadius: 4,
              padding: '2px 8px',
              letterSpacing: '0.06em',
            }}
          >
            {card.referenceCode}
          </span>
        )}
      </div>

      {/* Title */}
      <h1
        style={{
          fontFamily: typography.fontFamily + ', system-ui, sans-serif',
          fontSize: scaledTitle,
          fontWeight: typography.titleWeight,
          color: colors.headerText,
          lineHeight: 1.2,
          letterSpacing: '-0.01em',
          margin: 0,
          position: 'relative',
          zIndex: 1,
          maxWidth: '80%',
        }}
      >
        {card.title || 'Card Title'}
      </h1>

      {/* Subtitle */}
      {card.subtitle && (
        <p
          style={{
            fontFamily: typography.fontFamily + ', system-ui, sans-serif',
            fontSize: Math.round(13 * fontScale),
            fontWeight: 400,
            color: colors.headerText,
            opacity: 0.75,
            marginTop: 8,
            letterSpacing: '0.01em',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {card.subtitle}
        </p>
      )}
    </div>
  )
}

function KPIGrid({ metrics, design, layout }) {
  const { colors, typography } = design
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1
  if (!metrics || metrics.length === 0) return null

  const cols = metrics.length <= 3 ? metrics.length : metrics.length <= 4 ? 2 : 3

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 12,
        marginBottom: design.sections.spacing,
      }}
    >
      {metrics.map(kpi => (
        <div
          key={kpi.id}
          style={{
            padding: '16px 12px',
            backgroundColor: colors.chipBackground,
            borderRadius: 10,
            textAlign: 'center',
            border: `1px solid ${colors.chipBackground}`,
          }}
        >
          <div
            style={{
              fontFamily: typography.fontFamily + ', system-ui, sans-serif',
              fontSize: Math.round(28 * fontScale),
              fontWeight: 800,
              color: colors.headerBackground,
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            {kpi.value}
          </div>
          <div
            style={{
              fontFamily: typography.fontFamily + ', system-ui, sans-serif',
              fontSize: Math.round(10 * fontScale),
              fontWeight: 500,
              color: colors.bodyText,
              opacity: 0.65,
              marginTop: 4,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {kpi.label}
          </div>
          {kpi.change && (
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: kpi.trend === 'up' ? '#2E7D32' : kpi.trend === 'down' ? '#C62828' : '#757575',
                marginTop: 3,
              }}
            >
              {kpi.trend === 'up' ? '↑' : kpi.trend === 'down' ? '↓' : '→'} {kpi.change}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function SectionLabel({ label, design }) {
  const { colors, typography } = design
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1

  return (
    <div
      style={{
        fontFamily: typography.fontFamily + ', system-ui, sans-serif',
        fontSize: Math.round(10 * fontScale),
        fontWeight: 600,
        letterSpacing: typography.labelLetterSpacing,
        textTransform: 'uppercase',
        color: design.sections.labelColor || colors.accent,
        marginBottom: 6,
      }}
    >
      {label}
    </div>
  )
}

function ChipList({ chips, design }) {
  const { colors, typography } = design
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {chips.map((chip, i) => (
        <span
          key={i}
          style={{
            backgroundColor: colors.chipBackground,
            color: colors.chipText || colors.bodyText,
            fontSize: Math.round(11 * fontScale),
            fontWeight: 500,
            padding: '4px 10px',
            borderRadius: 6,
            fontFamily: typography.fontFamily + ', system-ui, sans-serif',
            letterSpacing: '0.01em',
          }}
        >
          {chip}
        </span>
      ))}
    </div>
  )
}

function BulletList({ bullets, design }) {
  const { colors, typography } = design
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1

  return (
    <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none' }}>
      {bullets.filter(b => b.trim()).map((bullet, i) => (
        <li
          key={i}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 8,
            marginBottom: 5,
            fontFamily: typography.fontFamily + ', system-ui, sans-serif',
            fontSize: Math.round(13 * fontScale),
            color: colors.bodyText,
            lineHeight: typography.bodyLineHeight,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: '50%',
              backgroundColor: colors.accent,
              marginTop: Math.round(typography.bodyLineHeight * 13 * fontScale * 0.4),
              flexShrink: 0,
            }}
          />
          {bullet}
        </li>
      ))}
    </ul>
  )
}

function SectionBlock({ section, design }) {
  const { colors, typography } = design
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1

  const renderContent = () => {
    if (section.contentMode === 'chips') {
      return <ChipList chips={section.chips || []} design={design} />
    }
    if (section.contentMode === 'bullets') {
      return <BulletList bullets={section.bullets || []} design={design} />
    }
    return (
      <p
        style={{
          fontFamily: typography.fontFamily + ', system-ui, sans-serif',
          fontSize: Math.round(13 * fontScale),
          color: colors.bodyText,
          lineHeight: typography.bodyLineHeight,
          margin: 0,
          whiteSpace: 'pre-wrap',
        }}
      >
        {section.content}
      </p>
    )
  }

  return (
    <div>
      {section.showLabel && section.label && (
        <SectionLabel label={section.label} design={design} />
      )}
      {renderContent()}
    </div>
  )
}

function CardBody({ card, design, layout }) {
  const { colors } = design
  const sectionGap = design.sections.spacing
  const px = layout.padding.body

  const visibleSections = card.sections.filter(s => s.isVisible)

  // Build rows — pair 2-col sections
  const rows = []
  let i = 0
  while (i < visibleSections.length) {
    const sec = visibleSections[i]
    if (sec.isTwoColumnLeft && visibleSections[i + 1]) {
      rows.push({ type: 'two-col', left: sec, right: visibleSections[i + 1] })
      i += 2
    } else {
      rows.push({ type: 'single', section: sec })
      i++
    }
  }

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: colors.bodyBackground,
        padding: `${px * 0.75}px ${px}px`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: sectionGap,
      }}
    >
      {/* KPI metrics for dashboard template */}
      {card.kpiMetrics && card.kpiMetrics.length > 0 && (
        <KPIGrid metrics={card.kpiMetrics} design={design} layout={layout} />
      )}

      {rows.map((row, idx) => {
        if (row.type === 'two-col') {
          return (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 24,
              }}
            >
              <SectionBlock section={row.left} design={design} />
              <SectionBlock section={row.right} design={design} />
            </div>
          )
        }
        return <SectionBlock key={idx} section={row.section} design={design} />
      })}
    </div>
  )
}

function CardFooter({ card, design, layout }) {
  const { colors, typography, footer } = design
  if (!footer.show) return null
  const fontScale = FONT_SIZE_SCALE[typography.fontSize] || 1
  const px = layout.padding.footer

  return (
    <div
      style={{
        backgroundColor: footer.showBand ? `${colors.headerBackground}12` : colors.bodyBackground,
        padding: `${px * 0.5}px ${layout.padding.body}px ${px * 0.8}px`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: `1px solid ${colors.chipBackground}`,
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {card.footer?.showClassification && card.footer?.classificationBadge && (
          <span
            style={{
              fontSize: 8,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: colors.accent,
              backgroundColor: colors.chipBackground,
              padding: '2px 6px',
              borderRadius: 3,
              fontFamily: 'Inter, system-ui',
            }}
          >
            {card.footer.classificationBadge}
          </span>
        )}
        {card.footer?.showInstitution && card.footer?.institutionName && (
          <span
            style={{
              fontFamily: typography.fontFamily + ', system-ui, sans-serif',
              fontSize: Math.round(9 * fontScale),
              fontWeight: 500,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: footer.textColor || colors.footerText || '#9E9E9E',
            }}
          >
            {card.footer.institutionName}
          </span>
        )}
      </div>
      {card.footer?.showDate && card.footer?.date && (
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: Math.round(9 * fontScale),
            color: footer.textColor || colors.footerText || '#9E9E9E',
          }}
        >
          {card.footer.date}
        </span>
      )}
    </div>
  )
}

const CardPreview = React.forwardRef(function CardPreview({ card, design, layout }, ref) {
  const orientation = layout.orientation || 'portrait-a4'
  const dims = CARD_DIMENSIONS[orientation] || CARD_DIMENSIONS['portrait-a4']
  const { colors } = design

  return (
    <div
      ref={ref}
      className="card-export-root"
      style={{
        width: dims.width,
        height: dims.height,
        backgroundColor: colors.bodyBackground,
        borderRadius: 18,
        overflow: 'hidden',
        boxShadow: '0 24px 80px rgba(0,0,0,0.18)',
        display: 'flex',
        flexDirection: 'column',
        direction: design.rtl ? 'rtl' : 'ltr',
        fontFamily: design.typography.fontFamily + ', system-ui, sans-serif',
        position: 'relative',
      }}
    >
      <HeaderBand card={card} design={design} layout={layout} dims={dims} />
      <CardBody card={card} design={design} layout={layout} />
      <CardFooter card={card} design={design} layout={layout} />
    </div>
  )
})

export default CardPreview
