import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { UserRole } from '@/types/role'
import { clearStoredRole, getStoredRole, roleHomePath, setStoredRole } from '@/utils/role'

type RoleContextValue = {
  role: UserRole | null
  setRole: (role: UserRole) => void
  clearRole: () => void
  homePath: string | null
}

const RoleContext = createContext<RoleContextValue | null>(null)

type RoleProviderProps = {
  children: ReactNode
}

export function RoleProvider({ children }: RoleProviderProps) {
  const [role, setRoleState] = useState<UserRole | null>(() => getStoredRole())

  const setRole = useCallback((next: UserRole) => {
    setStoredRole(next)
    setRoleState(next)
  }, [])

  const clearRole = useCallback(() => {
    clearStoredRole()
    setRoleState(null)
  }, [])

  const value = useMemo(
    () => ({
      role,
      setRole,
      clearRole,
      homePath: role ? roleHomePath(role) : null,
    }),
    [role, setRole, clearRole],
  )

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
}

export function useRole() {
  const context = useContext(RoleContext)
  if (!context) {
    throw new Error('useRole must be used within RoleProvider')
  }
  return context
}
