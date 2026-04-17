import { ReactNode } from 'react'

interface LayoutProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export function Layout({ title, subtitle, children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 p-6 text-ink">
      <div className="mx-auto max-w-6xl space-y-4">
        <header className="rounded-xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {subtitle ? <p className="mt-2 text-sm text-muted">{subtitle}</p> : null}
        </header>
        {children}
      </div>
    </div>
  )
}
