import foto from '../assets/foto-perfil.jpeg'
import { useEffect, useState } from 'react'

const links = [
  {
    label: 'Peça seu orçamento',
    href: 'https://wa.me/message/UICX5SH2RH7UO1/',
    tag: 'whatsapp',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.524 5.845L.057 23.082a.75.75 0 0 0 .921.921l5.237-1.467A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.66-.5-5.19-1.375l-.37-.217-3.836 1.074 1.074-3.836-.217-.37A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
  },
  {
    label: 'Ver portfólio',
    href: 'https://anateixeiradev.vercel.app/',
    tag: 'portfolio',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/devcarolteixeira/',
    tag: 'social',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

const LINES = [
  '> carol.dev --status online',
  '> skills: sites que vendem de verdade',
]

export const Hub = () => {
  const [lines, setLines] = useState(['', ''])
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let lineIndex = 0
    let charIndex = 0

    const interval = setInterval(() => {
      if (lineIndex >= LINES.length) {
        clearInterval(interval)
        return
      }

      const current = LINES[lineIndex]

      if (charIndex < current.length) {
        setLines(prev => {
          const updated = [...prev]
          updated[lineIndex] = current.slice(0, charIndex + 1)
          return updated
        })
        charIndex++
      } else {
        lineIndex++
        charIndex = 0
      }
    }, 55)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const blink = setInterval(() => setShowCursor(c => !c), 530)
    return () => clearInterval(blink)
  }, [])

  return (
    <main className="min-h-screen bg-[#0d0d0f] text-white flex items-center justify-center px-4 py-12 font-mono">

      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative w-full max-w-sm flex flex-col gap-6">

        <div className="rounded-t-lg border border-white/10 bg-white/[0.04] px-4 py-2 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          <span className="ml-auto text-xs text-white/30 tracking-widest uppercase">hub.tsx</span>
        </div>

        <div className="border border-white/10 bg-white/[0.03] rounded-b-lg rounded-tr-lg px-6 py-8 flex flex-col items-center gap-6 backdrop-blur-sm">

          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-pink-500/30 blur-xl scale-110" />
            <img
              src={foto}
              alt="Carol Teixeira"
              className="relative z-10 w-24 h-24 rounded-full object-cover border-2 border-white/10"
            />
            <span className="absolute bottom-0 right-0 z-20 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#0d0d0f]" />
          </div>

          <div className="text-center flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
              Carol Teixeira
            </h1>
            <p className="text-sm text-white/50 tracking-widest uppercase">
              Fullstack Dev & UI Designer
            </p>
          </div>

          {/* Terminal — duas linhas com typing sequencial */}
          <div className="w-full bg-black/40 border border-white/8 rounded px-4 py-3 text-xs text-green-400 tracking-wide flex flex-col gap-1.5">
            {lines.map((line, i) => {
              const isLastActive = i === lines.findLastIndex(l => l.length > 0)
              return (
                <div key={i} className="flex items-center min-h-[16px]">
                  <span>{line}</span>
                  {isLastActive && (
                    <span
                      className={`inline-block w-[7px] h-[13px] bg-green-400 ml-0.5 align-middle transition-opacity ${
                        showCursor ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Nest.js', 'Node'].map(tech => (
              <span
                key={tech}
                className="text-[11px] px-2 py-0.5 rounded border border-violet-500/30 bg-violet-500/10 text-violet-300 tracking-wide"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="w-full flex flex-col gap-3">
            {links.map(({ label, href, tag, icon }) => (
              
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between w-full border border-white/10 hover:border-violet-500/50 bg-white/[0.03] hover:bg-violet-500/10 rounded px-4 py-3 transition-all duration-200"
              >
                <div className="flex items-center gap-3 text-white/80 group-hover:text-white transition-colors">
                  <span className="text-violet-400 group-hover:text-violet-300">{icon}</span>
                  <span className="text-sm">{label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/20 group-hover:text-violet-500/60 transition-colors">
                    ./{tag}
                  </span>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5 text-white/20 group-hover:text-violet-400 transition-colors">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          <p className="text-[11px] text-white/20 tracking-widest">
            © {new Date().getFullYear()} &nbsp;·&nbsp; made with {'</>'}
          </p>

        </div>
      </div>
    </main>
  )
}