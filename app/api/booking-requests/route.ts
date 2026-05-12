import { createServerSupabaseClient } from "@/lib/supabase/server"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient()

    // Check if user is authenticated
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      )
    }

    // Parse form data
    const formData = await request.formData()
    const workerId = formData.get("workerId") as string
    const categorySlug = formData.get("categorySlug") as string
    const subServiceId = formData.get("subServiceId") as string
    const description = formData.get("description") as string
    const address = formData.get("address") as string
    const preferredDate = formData.get("preferredDate") as string
    const preferredTime = formData.get("preferredTime") as string
    const imageFile = formData.get("image") as File | null

    // Validate required fields
    if (!workerId || !categorySlug || !subServiceId || !description || !address) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Check for duplicate pending requests
    const { data: existingRequest } = await supabase
      .from("booking_requests")
      .select("id")
      .eq("client_id", user.id)
      .eq("worker_id", workerId)
      .eq("status", "pending")
      .single()

    if (existingRequest) {
      return NextResponse.json(
        { error: "You already have a pending request with this worker" },
        { status: 409 }
      )
    }

    // Handle image upload if provided
    let imageUrl: string | null = null
    if (imageFile && imageFile.size > 0) {
      // For now, we'll skip image upload and handle it later
      // In production, you'd upload to a storage service
      imageUrl = null
    }

    // Create booking request
    const { data: bookingRequest, error: insertError } = await supabase
      .from("booking_requests")
      .insert({
        client_id: user.id,
        worker_id: workerId,
        category_slug: categorySlug,
        sub_service_id: subServiceId,
        description,
        address,
        preferred_date: preferredDate || null,
        preferred_time: preferredTime || null,
        image_url: imageUrl,
        status: "pending",
        inspection_required: true, // Default to inspection required
      })
      .select()
      .single()

    if (insertError) {
      console.error("Error creating booking request:", insertError)
      return NextResponse.json(
        { error: "Failed to create booking request" },
        { status: 500 }
      )
    }

    // TODO: Send notification to worker
    // This would involve a notification system or email

    return NextResponse.json({
      success: true,
      data: bookingRequest,
    })
  } catch (error) {
    console.error("Booking request error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const role = searchParams.get("role") // "client" or "worker"

    // Check if user is authenticated
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      )
    }

    let query = supabase
      .from("booking_requests")
      .select(`
        *,
        client:auth.users!client_id(id, email, raw_user_meta_data),
        worker:worker_profiles!worker_id(id, display_name, city, rating, verified),
        category:categories!category_slug(slug, title, short_title, visit_charge),
        sub_service:sub_services!sub_service_id(id, label, description)
      `)
      .order("created_at", { ascending: false })

    // Filter by user role
    if (role === "client") {
      query = query.eq("client_id", user.id)
    } else if (role === "worker") {
      query = query.eq("worker_id", user.id)
    } else {
      return NextResponse.json(
        { error: "Role parameter required (client or worker)" },
        { status: 400 }
      )
    }

    // Filter by status if provided
    if (status) {
      query = query.eq("status", status)
    }

    const { data: requests, error } = await query

    if (error) {
      console.error("Error fetching booking requests:", error)
      return NextResponse.json(
        { error: "Failed to fetch booking requests" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: requests,
    })
  } catch (error) {
    console.error("Booking requests fetch error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
