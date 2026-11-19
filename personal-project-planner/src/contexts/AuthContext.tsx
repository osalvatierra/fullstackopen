import { createContext, useContext, useReducer, ReactNode } from 'react'
import loginService from '../services/login'
import registerService from '../services/register'
import personService from '../services/personService'
import type { User, RegisterCredentials } from '../types/user'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  register: (credentials: RegisterCredentials) => Promise<void>
  updateUser: (updates: Partial<User>) => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
}

// Action Types
type AuthAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }

// Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.payload, isAuthenticated: true }
    case 'LOGOUT':
      return { user: null, isAuthenticated: false }
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      }
  }
}

// Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    authReducer,
    initialState,
  )

  const updateUser = (updates: Partial<User>) => {
    dispatch({
      type: 'UPDATE_USER',
      payload: updates,
    })
  }
  const login = async (username: string, password: string) => {
    try {
      const loginResponse = await loginService.login({
        username,
        password,
      })

      personService.setToken(loginResponse.token)
      dispatch({ type: 'LOGIN', payload: loginResponse })
    } catch (exception: unknown) {
      console.error('Login failed:', exception)
      throw exception
    }
  }

  const logout = () => {
    personService.setToken('')
    dispatch({ type: 'LOGOUT' })
  }

  const register = async (credentials: RegisterCredentials) => {
    const result = await registerService.register(credentials)

    if (result.status === 'ok') {
      throw new Error(result.error)
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, login, logout, register, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
