import { useAuth } from '@/app/providers/AuthProvider'
import { HomeDashboard } from '@/features/home'
import { KidDashboard } from '@/features/kid'

export function HomePage() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <KidDashboard /> : <HomeDashboard />
}
