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
  const content = target.querySelector('.v3-wrap')?.getBoundingClientRect() ?? section
  const readingBox = section.height + inset * 2 <= available ? section : content
  const lead = Math.max(inset, (available - readingBox.height) / 2)
  const desired = window.scrollY + readingBox.top - headerHeight - lead
  return Math.max(0, Math.min(desired, document.documentElement.scrollHeight - window.innerHeight))
}
