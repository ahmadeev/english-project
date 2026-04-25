import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { GlobalFiltersBar } from '../../features/filters/ui/GlobalFiltersBar.tsx'
import { SystemSettingsDialog } from '../../features/system-settings/ui/SystemSettingsDialog.tsx'
import { Button } from '../../shared/ui/Button/Button.tsx'
import { NAVIGATION_ITEMS } from '../router/navigation.ts'
import './AppLayout.css'

function getPageCopy(pathname: string) {
  if (pathname.startsWith('/teams/')) {
    return {
      eyebrow: 'Team Detail',
      title: 'Delivery signal breakdown',
      description:
        'Inspect team-level patterns, sort member metrics and raise issues without leaving context.',
    }
  }

  if (pathname === '/teams') {
    return {
      eyebrow: 'Teams',
      title: 'Portfolio scan',
      description:
        'Compare cycle time, completion rate and velocity across the organization in one dense view.',
    }
  }

  if (pathname === '/reports') {
    return {
      eyebrow: 'Reports',
      title: 'Submitted issue trail',
      description:
        'Review delivered report signals by member, team, category and submission date.',
    }
  }

  return {
    eyebrow: 'Dashboard',
    title: 'Engineering pulse',
    description:
      'A weekly editorial dashboard for pull request flow, review speed and commit behavior.',
  }
}

export function AppLayout() {
  const location = useLocation()
  const copy = getPageCopy(location.pathname)
  const showMemberFilter = location.pathname !== '/teams'
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false)

  return (
    <div className="app-layout">
      <aside className="app-layout__sidebar">
        <div className="app-layout__sidebar-panel">
          <div className="app-layout__brand">
            <p className="app-layout__brand-mark">Signals</p>
            <p className="app-layout__brand-note">
              Industrial editorial analytics for engineering teams.
            </p>
          </div>

          <nav className="app-layout__nav" aria-label="Primary">
            {NAVIGATION_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                className={({ isActive }) =>
                  isActive
                    ? 'app-layout__nav-link app-layout__nav-link_active'
                    : 'app-layout__nav-link'
                }
                end={item.href === '/'}
                to={item.href}
              >
                <span className="app-layout__nav-eyebrow">{item.eyebrow}</span>
                <span className="app-layout__nav-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="app-layout__sidebar-actions">
            <Button
              className="app-layout__settings-trigger"
              onClick={() => {
                setIsSettingsDialogOpen(true)
              }}
              variant="outline"
            >
              Settings & notes
            </Button>
          </div>
        </div>
      </aside>

      <main className="app-layout__main">
        <div className="app-layout__main-shell">
          <header className="app-layout__header">
            <div className="app-layout__headline">
              <p className="app-layout__eyebrow">{copy.eyebrow}</p>
              <h1 className="app-layout__title">{copy.title}</h1>
              <p className="app-layout__description">{copy.description}</p>
            </div>
          </header>

          <section className="app-layout__filters" aria-label="Global filters">
            <GlobalFiltersBar showMemberFilter={showMemberFilter} />
          </section>

          <section className="app-layout__content">
            <Outlet />
          </section>
        </div>
      </main>

      <SystemSettingsDialog
        isOpen={isSettingsDialogOpen}
        onClose={() => {
          setIsSettingsDialogOpen(false)
        }}
      />
    </div>
  )
}
