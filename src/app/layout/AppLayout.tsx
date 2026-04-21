import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { RoleScopePanel } from '../../features/access-scope/ui/RoleScopePanel.tsx'
import { GlobalFiltersBar } from '../../features/filters/ui/GlobalFiltersBar.tsx'
import { PerformanceModeToggle } from '../../features/performance-mode/ui/PerformanceModeToggle.tsx'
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

          <section className="app-layout__sidebar-section" aria-label="System controls">
            <div className="app-layout__sidebar-copy">
              <p className="app-layout__sidebar-caption">Settings</p>
              <p className="app-layout__sidebar-note">
                Secondary controls stay here so the main content flow remains focused.
              </p>
            </div>

            <div className="app-layout__settings">
              <div className="app-layout__performance">
                <p className="app-layout__sidebar-caption">Rendering</p>
                <PerformanceModeToggle />
              </div>
              <RoleScopePanel />
            </div>
          </section>

          <div className="app-layout__sidebar-footer">
            <p className="app-layout__sidebar-caption">Default range</p>
            <strong className="app-layout__sidebar-value">Last 7 days</strong>
            <p className="app-layout__sidebar-note">
              Role-aware states are stubbed. Real authentication is out of scope in
              MVP.
            </p>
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
            <GlobalFiltersBar />
          </section>

          <section className="app-layout__content">
            <Outlet />
          </section>
        </div>
      </main>
    </div>
  )
}
