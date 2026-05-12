"use client"

import * as React from "react"
import Link from "next/link"
import type { Route } from "next"
import { useRouter, useSearchParams } from "next/navigation"
import { useTranslation } from "react-i18next"
import {
  AlertCircle,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Loader2,
  Mail,
  RefreshCcw,
  ShieldCheck,
  Siren,
  SlidersHorizontal,
  UserRound,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/providers/toast-provider"
import { useAuth } from "@/features/auth/auth-context"
import {
  createAuthCallbackUrl,
  getAuthErrorMessage,
  normalizeNextPath,
} from "@/features/auth/utils"
import {
  roleDescriptions,
  roleLabels,
  type PublicSignupRole,
} from "@/features/auth/types"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createBrowserSupabaseClient } from "@/lib/supabase/client"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"
import { formatCurrency } from "@/lib/format"
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
} from "@/features/services/data/categories"
import type { ServiceCategorySlug } from "@/features/services/types"

type AuthFormProps = {
  mode: "login" | "signup"
}

type PendingState = "email" | "google" | "verify" | null

// Resend cooldown timer: 60 seconds between OTP resends
const RESEND_COOLDOWN_SECONDS = 60
const DEFAULT_WORKER_CATEGORY: ServiceCategorySlug = "electrician"

function useRoleOptions(): Array<{
  description: string
  icon: LucideIcon
  role: PublicSignupRole
}> {
  const { t } = useTranslation()
  return [
    {
      description: t("auth.login.customerDescription"),
      icon: UserRound,
      role: "customer",
    },
    {
      description: t("auth.login.workerDescription"),
      icon: BriefcaseBusiness,
      role: "worker",
    },
  ]
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.43.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.94l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  )
}

function useReadableAuthError() {
  const { t } = useTranslation()
  return React.useCallback(
    (message: string) => {
      const normalized = message.toLowerCase()

      if (normalized.includes("otp")) {
        return t("auth.login.otpRejected")
      }

      if (normalized.includes("signups not allowed")) {
        return t("auth.login.signupsNotAllowed")
      }

      if (normalized.includes("rate")) {
        return t("auth.login.rateLimited")
      }

      return message
    },
    [t]
  )
}

function toCurrencyNumber(value: string) {
  return Number(value.replace(/\D/g, ""))
}

export function AuthForm({ mode }: AuthFormProps) {
  const { t } = useTranslation()
  const isSignup = mode === "signup"
  const router = useRouter()
  const searchParams = useSearchParams()
  const { refresh } = useAuth()
  const { toast } = useToast()
  const getReadableAuthError = useReadableAuthError()
  const roleOptions = useRoleOptions()
  const [email, setEmail] = React.useState("")
  const [otp, setOtp] = React.useState("")
  const [step, setStep] = React.useState<"request" | "verify">("request")
  const [pending, setPending] = React.useState<PendingState>(null)
  const [selectedRole, setSelectedRole] =
    React.useState<PublicSignupRole>("customer")
  const [workerCategorySlug, setWorkerCategorySlug] =
    React.useState<ServiceCategorySlug>(DEFAULT_WORKER_CATEGORY)
  const [workerSubServiceIds, setWorkerSubServiceIds] = React.useState<
    string[]
  >([])
  const [workerVisitCharge, setWorkerVisitCharge] = React.useState("149")
  const [workerPriceMin, setWorkerPriceMin] = React.useState("149")
  const [workerPriceMax, setWorkerPriceMax] = React.useState("2500")
  const [workerEmergencyAvailable, setWorkerEmergencyAvailable] =
    React.useState(false)
  const [submittedRole, setSubmittedRole] =
    React.useState<PublicSignupRole | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [resendCooldown, setResendCooldown] = React.useState(0)
  const handledQueryToast = React.useRef(false)
  const cooldownIntervalRef = React.useRef<NodeJS.Timeout | null>(null)

  const configured = isSupabaseConfigured()
  const nextPath = normalizeNextPath(searchParams.get("next"))
  const isBusy = Boolean(pending)
  const trimmedEmail = email.trim().toLowerCase()
  const cleanOtp = otp.replace(/\D/g, "")
  const activeRole = submittedRole ?? selectedRole
  const selectedWorkerCategory = getCategoryBySlug(workerCategorySlug)
  const workerVisitChargeValue = toCurrencyNumber(workerVisitCharge)
  const workerPriceMinValue = toCurrencyNumber(workerPriceMin)
  const workerPriceMaxValue = toCurrencyNumber(workerPriceMax)
  const roleSelectionLocked = isBusy || step === "verify"
  const alternateHref = React.useMemo(() => {
    const href = isSignup ? routes.login : routes.signup

    if (nextPath === routes.dashboard) {
      return href
    }

    return `${href}?next=${encodeURIComponent(nextPath)}` as Route
  }, [isSignup, nextPath])

  function handleWorkerCategorySelect(categorySlug: ServiceCategorySlug) {
    const category = getCategoryBySlug(categorySlug)

    setWorkerCategorySlug(categorySlug)
    setWorkerSubServiceIds([])

    if (category) {
      setWorkerVisitCharge(String(category.visitCharge))
      setWorkerPriceMin(String(category.typicalPriceRange.min))
      setWorkerPriceMax(String(category.typicalPriceRange.max))
    }
  }

  function toggleWorkerSubService(subServiceId: string) {
    setWorkerSubServiceIds((current) =>
      current.includes(subServiceId)
        ? current.filter((id) => id !== subServiceId)
        : [...current, subServiceId]
    )
  }

  function getWorkerProfileMetadata() {
    const category = getCategoryBySlug(workerCategorySlug)
    const subServiceLabels =
      category?.subServices
        .filter((subService) => workerSubServiceIds.includes(subService.id))
        .map((subService) => subService.label) ?? []

    return {
      category_slug: workerCategorySlug,
      category_title: category?.title ?? "Electrician",
      sub_service_ids: workerSubServiceIds,
      sub_service_labels: subServiceLabels,
      visit_charge: workerVisitChargeValue,
      price_range: {
        min: workerPriceMinValue,
        max: workerPriceMaxValue,
      },
      pricing_type: "inspection",
      custom_pricing_note: t("auth.login.finalPrice"),
      emergency_available: workerEmergencyAvailable,
    }
  }

  function getWorkerProfileError() {
    if (!isSignup || selectedRole !== "worker") {
      return null
    }

    if (!workerSubServiceIds.length) {
      return t("auth.login.selectSubService")
    }

    if (!workerPriceMinValue || !workerPriceMaxValue) {
      return t("auth.login.validPrice")
    }

    if (workerPriceMinValue > workerPriceMaxValue) {
      return t("auth.login.priceRangeError")
    }

    return null
  }

  React.useEffect(() => {
    if (handledQueryToast.current) {
      return
    }

    handledQueryToast.current = true

    const signedOut = searchParams.get("signedOut")
    const queryError = getAuthErrorMessage(searchParams.get("error"))

    if (signedOut) {
      toast({
        title: t("auth.login.signedOut"),
        description: t("auth.login.sessionEnded"),
        variant: "success",
      })
    }

    if (queryError) {
      toast({
        title: t("auth.login.authFailed"),
        description: queryError,
        variant: "destructive",
      })
    }
  }, [searchParams, toast])

  // Cleanup cooldown interval on unmount
  React.useEffect(() => {
    return () => {
      if (cooldownIntervalRef.current) {
        clearInterval(cooldownIntervalRef.current)
      }
    }
  }, [])

  async function handleSendCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!configured) {
      setError(getAuthErrorMessage("config"))
      return
    }

    if (!trimmedEmail.includes("@")) {
      setError(t("auth.login.invalidEmail"))
      return
    }

    const workerProfileError = getWorkerProfileError()

    if (workerProfileError) {
      setError(workerProfileError)
      return
    }

    setPending("email")
    setSubmittedRole(selectedRole)

    const signupMetadata = {
      user_type: selectedRole,
      role: selectedRole,
      ...(selectedRole === "worker"
        ? { worker_profile: getWorkerProfileMetadata() }
        : {}),
    }

    const supabase = createBrowserSupabaseClient()
    const emailRedirectTo = createAuthCallbackUrl({
      nextPath,
      origin: window.location.origin,
      ...(isSignup ? { role: selectedRole } : {}),
    })

    const { error: signInError } = await supabase.auth.signInWithOtp({
      email: trimmedEmail,
      options: isSignup
        ? {
            data: signupMetadata,
            emailRedirectTo,
            shouldCreateUser: true,
          }
        : {
            emailRedirectTo,
            shouldCreateUser: false,
          },
    })

    setPending(null)

    if (signInError) {
      const message = getReadableAuthError(signInError.message)
      setSubmittedRole(null)
      setError(message)
      toast({
        title: "Code not sent",
        description: message,
        variant: "destructive",
      })
      return
    }

    setStep("verify")
    toast({
      title: t("auth.login.codeSent"),
      description: t("auth.login.codeSentDescription", { email: trimmedEmail }),
      variant: "success",
    })

    // Start cooldown timer for resend
    setResendCooldown(RESEND_COOLDOWN_SECONDS)
    if (cooldownIntervalRef.current) {
      clearInterval(cooldownIntervalRef.current)
    }
    cooldownIntervalRef.current = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          if (cooldownIntervalRef.current) {
            clearInterval(cooldownIntervalRef.current)
            cooldownIntervalRef.current = null
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  async function handleVerifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!configured) {
      setError(getAuthErrorMessage("config"))
      return
    }

    if (cleanOtp.length !== 6) {
      setError(t("auth.login.invalidOtp"))
      return
    }

    setPending("verify")

    const supabase = createBrowserSupabaseClient()
    const { data, error: verifyError } = await supabase.auth.verifyOtp({
      email: trimmedEmail,
      token: cleanOtp,
      type: "email",
    })

    if (verifyError) {
      const message = getReadableAuthError(verifyError.message)
      setPending(null)
      setError(message)
      toast({
        title: t("auth.login.codeRejected"),
        description: message,
        variant: "destructive",
      })
      return
    }

    if (isSignup && data.user) {
      await supabase.auth.updateUser({
        data: {
          ...data.user.user_metadata,
          user_type: activeRole,
          role: activeRole,
          ...(activeRole === "worker"
            ? { worker_profile: getWorkerProfileMetadata() }
            : {}),
        },
      })
    }

    await refresh()
    setPending(null)
    toast({
      title: t("auth.login.signedIn"),
      description: t("auth.login.sessionReady"),
      variant: "success",
    })
    router.replace(nextPath as Route)
    router.refresh()
  }

  async function handleResendCode() {
    setError(null)

    // Check if still in cooldown
    if (resendCooldown > 0) {
      setError(t("auth.login.waitResend", { seconds: resendCooldown }))
      return
    }

    if (!configured) {
      setError(getAuthErrorMessage("config"))
      return
    }

    if (!trimmedEmail.includes("@")) {
      setStep("request")
      setError(t("auth.login.invalidEmail"))
      return
    }

    setPending("email")

    const signupMetadata = {
      user_type: activeRole,
      role: activeRole,
      ...(activeRole === "worker"
        ? { worker_profile: getWorkerProfileMetadata() }
        : {}),
    }

    const supabase = createBrowserSupabaseClient()
    const emailRedirectTo = createAuthCallbackUrl({
      nextPath,
      origin: window.location.origin,
      ...(isSignup ? { role: activeRole } : {}),
    })

    const { error: resendError } = await supabase.auth.signInWithOtp({
      email: trimmedEmail,
      options: isSignup
        ? {
            data: signupMetadata,
            emailRedirectTo,
            shouldCreateUser: true,
          }
        : {
            emailRedirectTo,
            shouldCreateUser: false,
          },
    })

    setPending(null)

    if (resendError) {
      const message = getReadableAuthError(resendError.message)
      setError(message)
      toast({
        title: "Code not sent",
        description: message,
        variant: "destructive",
      })
      return
    }

    // Start cooldown after successful resend
    setResendCooldown(RESEND_COOLDOWN_SECONDS)
    if (cooldownIntervalRef.current) {
      clearInterval(cooldownIntervalRef.current)
    }
    cooldownIntervalRef.current = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          if (cooldownIntervalRef.current) {
            clearInterval(cooldownIntervalRef.current)
            cooldownIntervalRef.current = null
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    toast({
      title: t("auth.login.codeResent"),
      description: t("auth.login.codeResentDescription", { email: trimmedEmail }),
      variant: "success",
    })
  }

  async function handleGoogleLogin() {
    setError(null)

    if (!configured) {
      setError(getAuthErrorMessage("config"))
      return
    }

    const workerProfileError = getWorkerProfileError()

    if (workerProfileError) {
      setError(workerProfileError)
      return
    }

    setPending("google")

    try {
      const supabase = createBrowserSupabaseClient()

      // For signup, preserve the selected role by storing in session
      if (isSignup) {
        // Store selected role in sessionStorage so callback can retrieve it
        sessionStorage.setItem("apnora-signup-role", selectedRole)
        if (selectedRole === "worker") {
          sessionStorage.setItem(
            "apnora-worker-profile",
            JSON.stringify(getWorkerProfileMetadata())
          )
        }
      }

      const redirectTo = createAuthCallbackUrl({
        nextPath,
        origin: window.location.origin,
        // Note: Google OAuth doesn't preserve role in search params like email OTP
        // We handle this in sessionStorage instead
      })

      const { error: googleError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
          redirectTo,
          skipBrowserRedirect: false,
        },
      })

      if (googleError) {
        setPending(null)
        const message = getReadableAuthError(googleError.message)
        setError(message)
        toast({
          title: t("auth.login.googleSignInFailed"),
          description: message || t("auth.login.googleSignInDescription"),
          variant: "destructive",
        })
        return
      }

      // Supabase handles the redirect automatically for OAuth
    } catch (unknownError) {
      setPending(null)
      const message =
        unknownError instanceof Error
          ? unknownError.message
          : String(unknownError)
      setError(t("auth.login.unexpectedError"))
      toast({
        title: t("common.error"),
        description: message,
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b bg-card">
        <Badge variant="secondary" className="mb-3 w-fit gap-1.5">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          {isSignup ? "New account" : "Passwordless access"}
        </Badge>
        <CardTitle className="text-2xl">
          {isSignup ? "Create your account" : "Sign in"}
        </CardTitle>
        <CardDescription>
          {isSignup
            ? "Set your starting role and verify your email."
            : "Enter your email and one-time code."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        {isSignup ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {roleOptions.map((option) => {
              const Icon = option.icon
              const isSelected = selectedRole === option.role

              return (
                <button
                  key={option.role}
                  type="button"
                  className={cn(
                    "rounded-lg border bg-background p-3 text-left transition-colors hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none",
                    isSelected && "border-primary bg-primary/5"
                  )}
                  onClick={() => setSelectedRole(option.role)}
                  disabled={roleSelectionLocked}
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon className="size-4 text-primary" aria-hidden="true" />
                    {isSelected ? (
                      <Check
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <div className="mt-3 text-sm font-medium">
                    {roleLabels[option.role]}
                  </div>
                  <div className="mt-1 text-xs leading-5 text-muted-foreground">
                    {option.description}
                  </div>
                </button>
              )
            })}
          </div>
        ) : null}

        {isSignup && selectedRole === "worker" && selectedWorkerCategory ? (
          <div className="space-y-4 rounded-lg border bg-muted/25 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium">Worker service setup</div>
                <div className="mt-1 text-xs leading-5 text-muted-foreground">
                  Only the four approved job categories are available.
                </div>
              </div>
              <Badge variant="secondary" className="gap-1">
                <SlidersHorizontal className="size-3" aria-hidden="true" />
                Flexible pricing
              </Badge>
            </div>

            <div>
              <label className="text-sm font-medium">Category</label>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {SERVICE_CATEGORIES.map((category) => {
                  const Icon = category.icon
                  const isSelected = workerCategorySlug === category.slug

                  return (
                    <button
                      key={category.slug}
                      type="button"
                      disabled={roleSelectionLocked}
                      onClick={() => handleWorkerCategorySelect(category.slug)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border bg-background p-3 text-left text-sm transition-colors hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60",
                        isSelected && "border-primary bg-primary/5"
                      )}
                    >
                      <span className="flex size-8 items-center justify-center rounded-md bg-primary/10">
                        <Icon
                          className="size-4 text-primary"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-medium">{category.shortTitle}</span>
                      {isSelected ? (
                        <Check
                          className="ml-auto size-4 text-primary"
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Sub-services</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedWorkerCategory.subServices.map((subService) => {
                  const isSelected = workerSubServiceIds.includes(subService.id)

                  return (
                    <button
                      key={subService.id}
                      type="button"
                      disabled={roleSelectionLocked}
                      onClick={() => toggleWorkerSubService(subService.id)}
                      className={cn(
                        "rounded-md border bg-background px-3 py-2 text-xs font-medium transition-colors hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60",
                        isSelected &&
                          "border-primary bg-primary/10 text-primary"
                      )}
                    >
                      {subService.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-2">
                <label
                  htmlFor="worker-visit-charge"
                  className="text-sm font-medium"
                >
                  Visit charge
                </label>
                <Input
                  id="worker-visit-charge"
                  inputMode="numeric"
                  value={workerVisitCharge}
                  onChange={(event) =>
                    setWorkerVisitCharge(event.target.value.replace(/\D/g, ""))
                  }
                  disabled={roleSelectionLocked}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="worker-price-min"
                  className="text-sm font-medium"
                >
                  Starting price
                </label>
                <Input
                  id="worker-price-min"
                  inputMode="numeric"
                  value={workerPriceMin}
                  onChange={(event) =>
                    setWorkerPriceMin(event.target.value.replace(/\D/g, ""))
                  }
                  disabled={roleSelectionLocked}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="worker-price-max"
                  className="text-sm font-medium"
                >
                  Price up to
                </label>
                <Input
                  id="worker-price-max"
                  inputMode="numeric"
                  value={workerPriceMax}
                  onChange={(event) =>
                    setWorkerPriceMax(event.target.value.replace(/\D/g, ""))
                  }
                  disabled={roleSelectionLocked}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border bg-background p-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-medium">
                  Final price after inspection
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {formatCurrency(workerPriceMinValue || 0)} start,{" "}
                  {workerVisitChargeValue
                    ? `${formatCurrency(workerVisitChargeValue)} visit`
                    : "free visit"}
                </div>
              </div>
              <button
                type="button"
                disabled={roleSelectionLocked}
                onClick={() =>
                  setWorkerEmergencyAvailable((available) => !available)
                }
                className={cn(
                  "inline-flex h-9 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60",
                  workerEmergencyAvailable
                    ? "border-warning bg-warning/15 text-warning-foreground"
                    : "bg-background"
                )}
              >
                <Siren className="size-4" aria-hidden="true" />
                Emergency availability
              </button>
            </div>
          </div>
        ) : null}

        {!configured ? (
          <div className="flex gap-3 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-warning-foreground">
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{getAuthErrorMessage("config")}</span>
          </div>
        ) : null}

        {error ? (
          <div className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{error}</span>
          </div>
        ) : null}

        {step === "request" ? (
          <form className="space-y-4" onSubmit={handleSendCode}>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="pl-9"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={isBusy}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={!configured || isBusy}
            >
              {pending === "email" ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : null}
              Send email code
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={handleVerifyCode}>
            <div className="rounded-lg border bg-muted/40 p-3 text-sm">
              <div className="text-muted-foreground">Code sent to</div>
              <div className="mt-1 font-medium">{trimmedEmail}</div>
            </div>
            <div className="space-y-2">
              <label htmlFor="otp" className="text-sm font-medium">
                Verification code
              </label>
              <Input
                id="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="123456"
                className="h-12 text-center font-mono text-lg tracking-[0.35em]"
                value={otp}
                onChange={(event) =>
                  setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                disabled={isBusy}
                required
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <Button type="submit" size="lg" disabled={!configured || isBusy}>
                {pending === "verify" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : null}
                Verify code
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={isBusy || resendCooldown > 0}
                onClick={handleResendCode}
                title={
                  resendCooldown > 0
                    ? `Wait ${resendCooldown}s to resend`
                    : "Resend verification code"
                }
              >
                {pending === "email" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : resendCooldown > 0 ? (
                  <span className="text-xs font-medium">{resendCooldown}s</span>
                ) : (
                  <RefreshCcw className="size-4" aria-hidden="true" />
                )}
                {resendCooldown > 0 ? "" : "Resend"}
              </Button>
            </div>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              disabled={isBusy}
              onClick={() => {
                setStep("request")
                setOtp("")
                setSubmittedRole(null)
                setError(null)
              }}
            >
              Use another email
            </Button>
          </form>
        )}

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">or</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full"
          disabled={!configured || isBusy}
          onClick={handleGoogleLogin}
        >
          {pending === "google" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <GoogleMark />
          )}
          Continue with Google
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          {isSignup ? "Already have access?" : "New to Apnora?"}{" "}
          <Link
            href={alternateHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {isSignup ? "Sign in" : "Create account"}
          </Link>
        </p>

        {isSignup ? (
          <p className="text-center text-xs leading-5 text-muted-foreground">
            {roleDescriptions[activeRole]}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
