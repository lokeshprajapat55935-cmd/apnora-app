/**
 * Apnora Brand Identity
 *
 * Centralized branding constants for the Apnora marketplace.
 * All brand references should use these constants for consistency.
 */

export const apnoraBrand = {
  // Primary branding
  name: "Apnora",
  fullName: "Apnora Marketplace",

  // Taglines and messaging
  tagline: "Local workers, reliably booked",
  headline: "Book verified nearby workers with transparent rates",
  description:
    "A local worker marketplace for booking verified nearby professionals with transparent pricing, fast matching, and dependable operations.",

  // Core value propositions
  values: {
    households: "Households and local businesses",
    workers: "Verified nearby workers",
    transparency: "Transparent rates",
    speed: "Fast matching",
    quality: "Operational quality controls",
  },

  // Social and contact
  social: {
    twitter: "@apnora",
    email: "hello@apnora.com",
  },

  // URLs and domains
  domains: {
    main: "apnora.local",
    api: "https://api.apnora.local",
  },

  // Storage and persistence keys
  storage: {
    theme: "apnora-theme",
    prefix: "apnora-",
  },

  // Error and success messages
  messages: {
    workspace: "Your protected Apnora workspace.",
    noAccount: "No Apnora account exists for that email yet.",
    sessionEnded: "Your Apnora session has ended on this device.",
    sessionReady: "Your secure Apnora session is ready.",
    signInCode: (email: string) =>
      `Check ${email} for the Apnora sign-in code.`,
    accessLane: "Choose your Apnora access lane.",
    passwordless: "Access Apnora without a password.",
    error: "Apnora hit an unrecoverable state.",
    notFound: "Back to Apnora",
    unauthorized: "This Apnora account does not have access to that workspace.",
    join: "Join Apnora",
    newUser: "New to Apnora?",
  },

  // Brand personality keywords
  personality: {
    tone: ["modern", "trustworthy", "approachable"],
    market: "modern Indian startup",
    positioning: "premium but local",
    handcrafted: true,
  },

  // Design system metadata
  design: {
    typeface: "system fonts - clean typography",
    colors: {
      primary: "neutral with subtle warmth",
      accent: "minimalist accent colors",
    },
    aesthetic: "minimal UI with handcrafted feel",
  },
} as const

/**
 * Get a branding message with optional context
 */
export function getBrandMessage(
  key: keyof typeof apnoraBrand.messages,
  ...args: unknown[]
): string {
  const message = apnoraBrand.messages[key as keyof typeof apnoraBrand.messages]

  if (typeof message === "function") {
    return (message as unknown as (...args: unknown[]) => string)(...args)
  }

  return message as string
}

/**
 * Brand color utilities
 */
export const brandColors = {
  primary: "#0f172a", // slate-900 - trustworthy, professional
  secondary: "#64748b", // slate-500 - approachable neutrality
  accent: "#0ea5e9", // sky-500 - modern, local warmth
} as const
