import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@dypai-ai/client-sdk/react'
import { appConfig } from '@/lib/app-config'
import { ArrowRight, Layers3, LogOut, Rocket, ShieldCheck, Sparkles } from 'lucide-react'

const Index = () => {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    navigate(appConfig.loginPath)
  }

  return (
    <div className="min-h-screen overflow-hidden section-gradient">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.20),transparent_30%),radial-gradient(circle_at_bottom_left,hsl(var(--accent)/0.18),transparent_28%)]" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-medium">
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight">{appConfig.name}</p>
              <p className="text-xs text-muted-foreground">Starter shell</p>
            </div>
          </div>

          <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </header>

        <section className="flex flex-1 items-center py-12">
          <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-7 fade-in">
              <Badge className="gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-primary hover:bg-primary/10">
                <ShieldCheck className="h-3.5 w-3.5" />
                Authenticated workspace
              </Badge>

              <div className="space-y-5">
                <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-[-0.06em] text-foreground sm:text-7xl">
                  Your app starts polished.
                </h1>
                <p className="max-w-xl text-base leading-7 text-muted-foreground">
                  This blank template includes auth, private routes, UI components, design tokens, gradients, and shadows so every new product starts from a strong base.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="rounded-full border bg-white/70 px-3 py-1 shadow-soft">User: {user?.email ?? 'signed in'}</span>
                <span className="rounded-full border bg-white/70 px-3 py-1 shadow-soft">Vite + React</span>
                <span className="rounded-full border bg-white/70 px-3 py-1 shadow-soft">Client SDK</span>
              </div>
            </div>

            <Card className="overflow-hidden border-0 shadow-strong hover-lift">
              <CardContent className="space-y-6 p-7">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-accent text-white shadow-medium">
                  <Sparkles className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Ready to customize</p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight">Build the first module</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Replace this card with a dashboard, CRUD screen, marketplace, admin panel, or any product surface.
                  </p>
                </div>
                <div className="rounded-2xl bg-muted p-4">
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <Layers3 className="h-4 w-4 text-primary" />
                    Components, spacing and theme already wired
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  Start building
                  <ArrowRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Index
