import Link from 'next/link'

export default function LocaleNotFound() {
  return (
    <main id="main-content" className="container section">
      <p className="eyebrow">404</p>
      <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1, marginTop: '12px' }}>
        Página não encontrada.
      </h1>
      <p style={{ color: 'var(--muted-foreground)', maxWidth: '48ch', marginTop: '16px' }}>
        O endereço que você acessou não existe ou foi movido. Use os links abaixo para navegar pelo portfólio de Jorge Tavares.
      </p>
      <div className="hero-actions" style={{ marginTop: '28px' }}>
        <Link href="/pt" className="action action-primary">Ir para o início</Link>
        <Link href="/pt/labs" className="action action-secondary">Explorar Labs</Link>
        <Link href="/pt#work" className="action action-secondary">Ver projetos</Link>
        <Link href="/pt#contact" className="action action-secondary">Contato</Link>
      </div>
    </main>
  )
}
