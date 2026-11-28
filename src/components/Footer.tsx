import { ArrowUp, Mail } from 'lucide-react'
import { GithubIcon } from './icons'
import { NAV } from './nav'
import avatar from '../assets/avatar.webp'
import { EMAIL, GH } from '../data/projects'

export default function Footer() {
  return (
    <footer className="w-full border-t border-line px-5 py-6 xl:pl-[112px]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-4">
        <p className="flex items-center gap-3 text-sm text-fg">
          <img src={avatar} alt="" className="h-9 w-9 rounded-full border border-line object-cover" />
          Sathya Krishna <span className="text-dim">© {new Date().getFullYear()}</span>
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {NAV.slice(1).map(n => <a key={n.id} href={`#${n.id}`} className="hover:text-fg">{n.label}</a>)}
        </nav>
        <div className="ml-auto flex gap-2">
          <a href={GH} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass grid h-10 w-10 place-items-center rounded-full text-muted hover:text-fg"><GithubIcon size={16} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="glass grid h-10 w-10 place-items-center rounded-full text-muted hover:text-fg"><Mail size={16} /></a>
          <a href="#hero" aria-label="Back to top" className="glass grid h-10 w-10 place-items-center rounded-full text-muted hover:text-fg"><ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
