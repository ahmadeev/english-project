import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardPage } from '../../pages/dashboard/DashboardPage.tsx'
import { ReportsPage } from '../../pages/reports/ReportsPage.tsx'
import { TeamDetailsPage } from '../../pages/team-details/TeamDetailsPage.tsx'
import { TeamsPage } from '../../pages/teams/TeamsPage.tsx'
import { AppLayout } from '../layout/AppLayout.tsx'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/teams/:teamId" element={<TeamDetailsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  )
}
