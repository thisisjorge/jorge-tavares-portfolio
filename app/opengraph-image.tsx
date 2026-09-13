import { ImageResponse } from 'next/og'

export const alt = 'Jorge Tavares — Web, automação e IA. Melhor juntas.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#111312', color: '#edeeeb', padding: '60px 75px', fontFamily: 'sans-serif' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 23 }}><span>jorge.tavares /</span><span style={{ color: '#a2bd8c', fontSize: 17 }}>jorgetavares.dev</span></div><div style={{ display: 'flex', flexDirection: 'column', marginTop: 72, fontSize: 78, lineHeight: 1.08, letterSpacing: '-4px' }}><span>Web, automação e IA.</span><span style={{ color: '#b2ef8c' }}>Melhor juntas.</span></div><div style={{ marginTop: 'auto', display: 'flex', gap: 30, borderTop: '1px solid #394330', paddingTop: 23, color: '#a4b498', fontSize: 17 }}><span>WEB</span><span>→</span><span>APIs</span><span>→</span><span>AUTOMAÇÃO</span><span>→</span><span>IA</span><span>→</span><span>DADOS</span></div></div>, size)
}
