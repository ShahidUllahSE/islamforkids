import { ROLE_STORAGE_KEY, type UserRole } from '@/types/role'

export function isUserRole(value: unknown): value is UserRole {
  return value === 'kid' || value === 'parent'
}

export function getStoredRole(): UserRole | null {
  try {
    const value = localStorage.getItem(ROLE_STORAGE_KEY)
    return isUserRole(value) ? value : null
  } catch {
    return null
  }
}

export function setStoredRole(role: UserRole) {
  try {
    localStorage.setItem(ROLE_STORAGE_KEY, role)
  } catch {
    // ignore storage failures in private mode
  }
}

export function clearStoredRole() {
  try {
    localStorage.removeItem(ROLE_STORAGE_KEY)
  } catch {
    // ignore
  }
}

export function roleHomePath(role: UserRole) {
  return role === 'kid' ? '/kid/home' : '/parent/home'
}
