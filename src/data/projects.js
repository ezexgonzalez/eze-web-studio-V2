import fitnessPreview from '../assets/projects/fitness-preview.webp'

// Only the first record is approved. Do not pad this array to match Figma's 03.
export const projectsSection = {
  eyebrow: 'PROYECTOS',
  heading: ['Diseño que habla', 'por sí solo.'],
  intro: ['Una muestra de cómo el diseño puede expresar el carácter de un negocio.'],
  cta: 'VER PROYECTO',
  comingSoon: 'MÁS PROYECTOS EN CAMINO',
}

export const projects = [
  {
    id: 'fitness',
    category: 'GIMNASIO',
    title: 'Fuerza con método.',
    description: 'Demo de página web para un gimnasio boutique.',
    url: 'https://eze-demo-gimnasio.vercel.app/',
    preview: fitnessPreview,
    accent: '#FF5A45',
  },
]
