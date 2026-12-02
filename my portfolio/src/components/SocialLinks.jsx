import { GitHubIcon, LinkedInIcon } from './Icons'
import { profile } from '../data/content'

const items = [
  { href: profile.github, label: 'GitHub', Icon: GitHubIcon },
  { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
]

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={label}
          className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory transition duration-300 hover:border-brass hover:text-brass-2"
        >
          <Icon />
        </a>
      ))}
    </div>
  )
}
