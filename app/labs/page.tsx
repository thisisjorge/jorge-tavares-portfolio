import type { Metadata } from 'next'
import { LabsSection } from '@/components/labs-section'

export const metadata: Metadata = { title: 'Labs — Experimentos interativos', alternates: { canonical: '/labs' } }
export default function LabsPage() { return <main id="main-content"><LabsSection standalone /></main> }
