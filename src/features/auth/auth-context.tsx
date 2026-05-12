"use client"

import * as React from "react"
import type { Session, User } from "@supabase/supabase-js"

import { getRoleFromUser, type UserRole } from "@/features/auth/types"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createBrowserSupabaseClient } from "@/lib/supabase/client"

type AuthContextValue = {
  error: string | null
  isAuthenticated: boolean
  isLoading: boolean
  refresh: () => Promise<void>
  role: UserRole | null
  session: Session | null
  user: User | null
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = React.useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const hasSupabaseConfig = React.useMemo(() => isSupabaseConfigured(), [])
  const [error, setError] = React.useState<string | null>(null)
  const [session, setSession] = React.useState<Session | null>(null)
  const [user, setUser] = React.useState<User | null>(null)
  const [isLoading, setIsLoading] = React.useState(hasSupabaseConfig)

  const supabase = React.useMemo(() => {
    if (!hasSupabaseConfig) {
      return null
    }

    return createBrowserSupabaseClient()
  }, [hasSupabaseConfig])

  const applySession = React.useCallback((nextSession: Session | null) => {
    setSession(nextSession)
    setUser(nextSession?.user ?? null)
  }, [])

  const refresh = React.useCallback(async () => {
    if (!supabase) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    try {
      const { data, error: sessionError } = await supabase.auth.getSession()

      if (sessionError) {
        applySession(null)
        setError(sessionError.message)
      } else {
        applySession(data.session)
        setError(null)
      }
    } catch (sessionError) {
      applySession(null)
      setError(
        sessionError instanceof Error
          ? sessionError.message
          : "Unable to refresh the current auth session."
      )
    }

    setIsLoading(false)
  }, [applySession, supabase])

  React.useEffect(() => {
    if (!supabase) {
      return
    }

    let isMounted = true

    supabase.auth
      .getSession()
      .then(({ data, error: sessionError }) => {
        if (!isMounted) {
          return
        }

        if (sessionError) {
          applySession(null)
          setError(sessionError.message)
        } else {
          applySession(data.session)
          setError(null)
        }

        setIsLoading(false)
      })
      .catch((sessionError: unknown) => {
        if (!isMounted) {
          return
        }

        applySession(null)
        setError(
          sessionError instanceof Error
            ? sessionError.message
            : "Unable to read the current auth session."
        )
        setIsLoading(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      applySession(nextSession)
      setError(null)
      setIsLoading(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [applySession, supabase])

  const value = React.useMemo<AuthContextValue>(
    () => ({
      error,
      isAuthenticated: Boolean(user),
      isLoading,
      refresh,
      role: user ? getRoleFromUser(user) : null,
      session,
      user,
    }),
    [error, isLoading, refresh, session, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
