import { faqItems } from '../../data/faq.js'
import { contact } from '../../data/contact.js'
import preview from '../../assets/v3/fitness.jpg'
import plus from '../../assets/v3/plus.svg'
import minus from '../../assets/v3/minus.svg'
import { Action, Arrow, Label } from './primitives.jsx'
import RippleOrb from './RippleOrb.jsx'
import { Brand } from './Header.jsx'
import { navigation } from './navigation.js'

const steps = [
  ['Llega', 'Descubre tu negocio y quiere saber qué ofrecés.'],
  ['Busca respuestas', 'Intenta encontrar información sobre tus productos o servicios.'],
  ['Duda', 'No encuentra toda la información que necesita para decidir.'],
  ['Se va', 'Puede irse sin haber encontrado lo que buscaba.'],
]

const lostLine = "una consulta que no llega."

const principles = [
  ['CLARIDAD', 'Tus productos y servicios se encuentran fácilmente.'],
  ['CONFIANZA', 'Tu negocio se presenta con una identidad propia.'],
  ['ACCIÓN', 'Es fácil saber cómo consultar por lo que ofrecés.'],
]

export function Hero() {
  return (
    <section id="inicio" tabIndex={-1} className="v3-hero" aria-labelledby="v3-title">
      <div className="v3-wrap v3-hero-content">
        <RippleOrb />
        <Label>[ DISEÑO Y DESARROLLO WEB ]</Label>
        <h1 id="v3-title" className="v3-hero-title">
          <span>Webs que se<br className="v3-mobile-break" /> entienden.</span>
          <em>Diseño que<br className="v3-mobile-break" /> se recuerda.</em>
        </h1>
        <p className="v3-lead">Diseñamos y desarrollamos páginas web para negocios y profesionales que quieren mostrar lo que hacen y facilitar el contacto.</p>
        <div className="v3-hero-actions">
          <Action href="#proyectos" solid>VER PROYECTOS</Action>
          <Action href="#contacto">HABLEMOS</Action>
        </div>
      </div>
    </section>
  )
}

export function Problem() {
  return (
    <section id="problema" className="v3-problem" aria-labelledby="v3-problem-title">
      <div className="v3-wrap v3-problem-layout v3-edged">
        <Label>[ EL PROBLEMA ]</Label>
        <div className="v3-problem-intro" data-reveal="type">
          <h2 id="v3-problem-title">Cuando la<br className="v3-mobile-break" /> información es<br className="v3-problem-break" /> confusa,<em>el interés puede perderse.</em></h2>
          <div className="v3-lead">
            <p>Quien visita tu web quiere saber qué ofrecés y cómo contactarte.</p>
            <p>Si la información está dispersa, es más difícil decidir.</p>
          </div>
        </div>
        <ol className="v3-steps">
          {steps.map(([title, copy], index) => (
            <li key={title} data-reveal="step">
              <span className="v3-index" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3><p>{copy}</p>
            </li>
          ))}
        </ol>
        <p className="v3-problem-result">
          <span className="v3-label">Resultado posible:</span>
          <em className="v3-lost-signal">
            <span className="v3-signal-text">{lostLine}</span>
            <span className="v3-signal-band v3-signal-band-upper" data-signal={lostLine} aria-hidden="true" />
            <span className="v3-signal-band v3-signal-band-lower" data-signal={lostLine} aria-hidden="true" />
          </em>
        </p>
      </div>
    </section>
  )
}

export function Solution() {
  return (
    <section id="solucion" className="v3-solution v3-alt" aria-labelledby="v3-solution-title">
      <div className="v3-wrap v3-solution-layout v3-edged">
        <Label>[ LA SOLUCIÓN ]</Label>
        <div className="v3-solution-intro" data-reveal="quadrant">
          <h2 id="v3-solution-title">Diseñamos<br />cada página</h2>
          <p className="v3-lead">según lo que ofrecés y lo que tus clientes necesitan encontrar.</p>
        </div>
        {principles.map(([title, copy], index) => (
          <article key={title} data-reveal="quadrant" className={`v3-principle v3-principle-${index + 1}`}>
            <span className="v3-index" aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p className="v3-lead">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProjectPhoto() {
  return (
    <div className="v3-project-photo" data-reveal="photo">
      <img src={preview} width="1448" height="1086" loading="lazy" decoding="async"
        alt="Demo EWS Fitness en la pantalla de una notebook" />
    </div>
  )
}

function ReservedProject({ tall = false }) {
  return (
    <div className={`v3-project-reserved${tall ? ' v3-project-reserved-tall' : ''}`} aria-hidden="true">
      <div className="v3-project-reserved-image" />
      <svg className="v3-project-reserved-lines" viewBox="0 0 310 138" preserveAspectRatio="none" focusable="false">
        <rect width="254" height="18" rx="2" fill="#333" />
        <rect y="27" width="192" height="18" rx="2" fill="#333" />
        <rect y="62" width="96" height="8" rx="2" fill="#212121" />
        <rect y="85" width="280" height="8" rx="2" fill="#262626" />
        <rect y="102" width="232" height="8" rx="2" fill="#262626" />
        <rect y="126" width="88" height="8" rx="2" fill="#2b2b2b" />
      </svg>
    </div>
  )
}

export function Projects() {
  return (
    <section id="proyectos" tabIndex={-1} className="v3-projects" aria-labelledby="v3-projects-title">
      <div className="v3-wrap">
        <Label>Proyectos</Label>
        <div className="v3-projects-intro" data-reveal="type">
          <h2 id="v3-projects-title">Diseño que habla<em>por sí solo.</em></h2>
          <p className="v3-lead">Una muestra de cómo el diseño puede expresar el carácter de un negocio.</p>
        </div>
        <div className="v3-project-grid">
          <article className="v3-project-card">
            <ProjectPhoto />
            <div className="v3-project-copy" data-reveal="project">
              <h3>Fuerza con método.</h3>
              <Label>Gimnasio</Label>
              <p className="v3-project-desc">Demo de página web para un gimnasio boutique.</p>
              <Action href="https://eze-demo-gimnasio.vercel.app/" external>Ver proyecto</Action>
            </div>
          </article>
          <ReservedProject />
          <ReservedProject tall />
          <ReservedProject />
        </div>
        <p className="v3-more">Más proyectos en camino</p>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="estudio" tabIndex={-1} className="v3-about" aria-labelledby="v3-about-title">
      <div className="v3-wrap v3-about-layout">
        <Label>Sobre Eze Web Studio</Label>
        <h2 id="v3-about-title" data-reveal="studio"><span>Un estudio chico,</span><em>pensado para trabajar de cerca.</em></h2>
        <p className="v3-lead">Antes de diseñar, nos interesa entender tu negocio. Trabajamos a partir de tu identidad, tus servicios y lo que querés comunicar, cuidando cada detalle desde el diseño hasta la publicación.</p>
        <p className="v3-about-closing">Menos estructura de agencia. Más atención en cada proyecto.</p>
      </div>
    </section>
  )
}

function syncFaqExpanded(details) {
  details.querySelector('summary').setAttribute('aria-expanded', String(details.open))
}

function onFaqToggle({ currentTarget: details }) {
  // The native group covers modern browsers, including the static page. This
  // also enforces the same behavior in engines without grouped details.
  if (details.open) {
    for (const row of details.parentElement.querySelectorAll('details[open]')) {
      if (row === details) continue
      row.open = false
      syncFaqExpanded(row)
    }
  }
  syncFaqExpanded(details)
}

export function FAQ() {
  return (
    <section id="faq" tabIndex={-1} className="v3-faq v3-alt" aria-labelledby="v3-faq-title">
      <div className="v3-wrap v3-faq-layout v3-edged" data-anchor-content="">
        <Label>PREGUNTAS FRECUENTES</Label>
        <h2 id="v3-faq-title" data-reveal="type">Lo que suele surgir<br />antes de empezar.</h2>
        <div className="v3-faq-list" data-reveal="faq">
          {faqItems.map(({ id, question, answer }, index) => (
            <details key={id} className="v3-faq-item" name="v3-faq" open={index === 0 || undefined}
              ref={(details) => { if (details) syncFaqExpanded(details) }} onToggle={onFaqToggle}>
              <summary id={`v3-question-${id}`} aria-controls={`v3-answer-${id}`}>
                <span>{question}</span>
                <img className="v3-faq-plus" src={plus} alt="" width="20" height="20" />
                <img className="v3-faq-minus" src={minus} alt="" width="20" height="20" />
              </summary>
              <div id={`v3-answer-${id}`} className="v3-faq-answer">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contacto" data-clarity-mask="true" tabIndex={-1} className="v3-contact" aria-labelledby="v3-contact-title">
      <div className="v3-wrap v3-contact-layout v3-edged">
        <Label>Contacto</Label>
        <div className="v3-contact-intro" data-reveal="contact">
          <h2 id="v3-contact-title">¿Tenés una idea<em>en mente?</em></h2>
          <p className="v3-lead">{contact.description[0]}</p>
        </div>
        <div className="v3-contact-actions" data-reveal="channels">
          <Action className="v3-contact-cta-mobile" href={contact.externalCtaUrl} external solid>Hablemos</Action>
          <div className="v3-contact-methods">
            <a className="v3-contact-method" href={contact.emailHref}>
              <span><span className="v3-label">Email</span>{contact.email}</span><Arrow />
            </a>
            <a className="v3-contact-method" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              <span><span className="v3-label">Instagram</span>{contact.instagramHandle}</span><Arrow />
            </a>
          </div>
          <Action className="v3-contact-cta-desktop" href={contact.externalCtaUrl} external solid>Hablemos</Action>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="v3-footer v3-alt" data-clarity-mask="true">
      <div className="v3-wrap v3-footer-inner v3-edged">
        <Brand withName />
        <nav className="v3-footer-nav" aria-label="Navegación del pie">
          {navigation.map(({ id, label, footerLabel }) => <a key={id} href={`#${id}`}>{footerLabel || label}</a>)}
          <a className="v3-utility" href={contact.emailHref}>Email</a>
          <a className="v3-utility" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <div className="v3-footer-legal">
          <p className="v3-utility">© 2026 Eze Web Studio</p>
          <a href="/privacidad">Privacidad</a>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </div>
    </footer>
  )
}
