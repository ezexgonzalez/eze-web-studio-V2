export const navigation = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'estudio', label: 'Estudio' },
  { id: 'faq', label: 'Preguntas' },
  { id: 'contacto', label: 'Hablemos', footerLabel: 'Contacto' },
]

// Frame the real content below the sticky header. Use the whole section when
// it fits, otherwise let its editorial wrap define the reading entrance.
export function getAnchorTop(target, header) {
  if (target.id === 'inicio') return 0
  const headerHeight = header.getBoundingClientRect().height
  const available = Math.max(1, window.innerHeight - headerHeight)
  const inset = Math.max(20, Math.min(56, available * .055))
  const section = target.getBoundingClientRect()
  const explicitContent = target.querySelector('[data-anchor-content]')
  const content = (explicitContent ?? target.querySelector('.v3-wrap'))?.getBoundingClientRect() ?? section
  const readingBox = !explicitContent && section.height + inset * 2 <= available ? section : content
  const centeredLead = (available - readingBox.height) / 2
  // FAQ's outer padding is for reading between sections, not for the anchor.
  // If the whole group fits, use the available slack without cropping its last row.
  const lead = explicitContent
    ? (centeredLead >= 0 ? Math.min(48, centeredLead) : Math.min(28, inset))
    : Math.max(inset, centeredLead)
  const desired = window.scrollY + readingBox.top - headerHeight - lead
  return Math.max(0, Math.min(desired, document.documentElement.scrollHeight - window.innerHeight))
}
