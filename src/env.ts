import { z } from "zod"

const emptyStringToUndefined = (value: unknown) =>
  value === "" ? undefined : value

const optionalPublicUrl = z.preprocess(
  emptyStringToUndefined,
  z.string().url().optional()
)

const optionalPublicKey = z.preprocess(
  emptyStringToUndefined,
  z.string().min(1).optional()
)

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Apnora"),
    NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
    NEXT_PUBLIC_SUPABASE_URL: optionalPublicUrl,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: optionalPublicKey,
  })
  .superRefine((value, context) => {
    const hasSupabaseUrl = Boolean(value.NEXT_PUBLIC_SUPABASE_URL)
    const hasSupabaseKey = Boolean(value.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)

    if (hasSupabaseUrl === hasSupabaseKey) {
      return
    }

    context.addIssue({
      code: "custom",
      path: [
        hasSupabaseUrl
          ? "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
          : "NEXT_PUBLIC_SUPABASE_URL",
      ],
      message:
        "Supabase Auth requires both NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    })
  })

const parsedEnv = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
})

if (!parsedEnv.success) {
  const issues = parsedEnv.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n")

  throw new Error(`Invalid environment variables:\n${issues}`)
}

export const env = parsedEnv.data
