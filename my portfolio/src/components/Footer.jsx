import { profile } from '../data/content'
import SocialLinks from './SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl text-ivory">{profile.name}</p>
          <p className="mt-1 text-sm text-mist">{profile.profession}</p>
          <p className="mt-3 text-xs text-mist">© {CURRENT_YEAR} Ismail Javaid</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <SocialLinks />
          <a href="#top" className="text-sm text-mist underline-offset-4 hover:text-brass-2 hover:underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
