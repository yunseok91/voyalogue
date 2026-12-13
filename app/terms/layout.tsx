import { AdSenseScript } from '@/components/AdSenseScript'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AdSenseScript />
    </>
  )
}
