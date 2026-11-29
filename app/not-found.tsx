import Link from 'next/link'

export default function RootNotFound() {
  return (
    <html lang="pt-BR" className="dark">
      <body style={{ background: '#18181b', color: '#f4f2ee', fontFamily: 'system-ui, sans-serif', margin: 0, padding: '64px 24px' }}>
        <main style={{ maxWidth: '640px', margin: '0 auto' }}>
          <p style={{ color: '#b5b1bc', fontSize: '12px', letterSpacing: '0.08em' }}>404</p>
          <h1 style={{ fontSize: '2.5rem', lineHeight: 1.1, margin: '12px 0 16px' }}>Página não encontrada.</h1>
          <p style={{ color: '#b5b1bc', lineHeight: 1.6 }}>
            O endereço acessado não existe. Navegue para uma das páginas principais do portfólio de Jorge Tavares:
          </p>
          <nav aria-label="Links principais" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
            <Link href="/pt" style={{ background: '#cebbef', color: '#282033', padding: '12px 20px', borderRadius: '6px', textDecoration: 'none', fontWeight: 500 }}>Início (PT)</Link>
            <Link href="/en" style={{ border: '1px solid #85808d', color: '#f4f2ee', padding: '12px 20px', borderRadius: '6px', textDecoration: 'none' }}>Home (EN)</Link>
            <Link href="/pt/labs" style={{ border: '1px solid #85808d', color: '#f4f2ee', padding: '12px 20px', borderRadius: '6px', textDecoration: 'none' }}>Labs</Link>
            <Link href="/pt#contact" style={{ border: '1px solid #85808d', color: '#f4f2ee', padding: '12px 20px', borderRadius: '6px', textDecoration: 'none' }}>Contato</Link>
          </nav>
        </main>
      </body>
    </html>
  )
}
