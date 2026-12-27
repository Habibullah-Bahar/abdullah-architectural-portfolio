// `id` must match a section id on the page. Order follows the page.
import { skillGroups } from './skills'

export const navLinks = [
  ['home', 'Home'], ['projects', 'Project'], ['skills', 'Skill'], ['services', 'Service'],
  ['process', 'Process'], ['about', 'About'], ['contact', 'Contact'], ['footer', 'Footer'],
]
  .filter(([id]) => id !== 'skills' || skillGroups.some((g) => g.items.length))
  .map(([id, label]) => ({ id, label }))

// The navbar shows every link except Footer (the footer's quick links keep it)
export const headerLinks = navLinks.filter((link) => link.id !== 'footer')
