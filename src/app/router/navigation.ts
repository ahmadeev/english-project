export interface NavigationItem {
  href: string
  label: string
  eyebrow: string
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    href: '/',
    label: 'Dashboard',
    eyebrow: 'Overview',
  },
  {
    href: '/teams',
    label: 'Teams',
    eyebrow: 'Comparisons',
  },
  {
    href: '/reports',
    label: 'Reports',
    eyebrow: 'Follow-up',
  },
]
