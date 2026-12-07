import { useState } from 'react'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { useArena } from '../../app/arenaContext'

export default function Newsletter({ flash }: { flash: (msg: string) => void }) {
  const [email, setEmail] = useState('')
  const { isAuthenticated } = useArena()

  return (
    <section className="landing-section newsletter-section-v2" id="newsletter">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="overflow-hidden rounded-3xl border border-[#d7e2f1] landing-border bg-white landing-surface px-6 py-10 shadow-[0_12px_40px_rgba(22,55,100,0.06)] sm:px-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="landing-section-kicker">STAY IN THE LOOP</p>
                <h2 className="landing-section-title text-[1.75rem] sm:text-[2rem]">
                  Season updates, missions & House signals.
                </h2>
                <p className="landing-section-copy mt-3 max-w-md">
                  {isAuthenticated
                    ? 'You are signed in — enable notifications in your workspace for real-time Arena signals.'
                    : 'Leave your email to get demo release notes and Season 2 cadence reminders.'}
                </p>
              </div>
              <form
                className="flex flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!email.trim()) return
                  flash(`Thanks — we noted ${email.trim()} for Arena updates.`)
                  setEmail('')
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 flex-1 rounded-xl border border-[#cfdced] bg-[#f8faff] landing-soft px-4 text-sm text-[#173252] landing-ink outline-none ring-[#1e5cb5] placeholder:text-[#8aa0ba] focus:ring-2 dark:border-[#2a3d58] dark:bg-[#0a1220] dark:text-[#e8eef8] dark:placeholder:text-[#6a7f97]"
                  aria-label="Email for updates"
                />
                <Button type="submit" className="h-11 bg-[#1e5cb5] hover:bg-[#174b99]">
                  Notify me
                </Button>
              </form>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
