import { createServerSupabaseClient } from "@/lib/supabase/server"
import { NextRequest, NextResponse } from "next/server"

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    const body = await request.json()
    const { action, status } = body

    // Get current request to verify permissions
    const { data: currentRequest, error: fetchError } = await supabase
      .from("booking_requests")
      .select("*")
      .eq("id", id)
      .single()

    if (fetchError || !currentRequest) {
      return NextResponse.json(
        { error: "Booking request not found" },
        { status: 404 }
      )
    }

    // Check if user is authorized to update this request
    const isClient = currentRequest.client_id === user.id
    const isWorker = currentRequest.worker_id === user.id

    if (!isClient && !isWorker) {
      return NextResponse.json(
        { error: "Not authorized to update this request" },
        { status: 403 }
      )
    }

    let updateData: any = {}

    // Handle different actions
    switch (action) {
      case "accept":
        if (!isWorker) {
          return NextResponse.json(
            { error: "Only workers can accept requests" },
            { status: 403 }
          )
        }
        if (currentRequest.status !== "pending") {
          return NextResponse.json(
            { error: "Request is not pending" },
            { status: 400 }
          )
        }
        updateData = {
          status: "accepted",
          contact_unlocked: true,
          contact_unlocked_at: new Date().toISOString(),
        }
        break

      case "reject":
        if (!isWorker) {
          return NextResponse.json(
            { error: "Only workers can reject requests" },
            { status: 403 }
          )
        }
        if (currentRequest.status !== "pending") {
          return NextResponse.json(
            { error: "Request is not pending" },
            { status: 400 }
          )
        }
        updateData = { status: "rejected" }
        break

      case "complete":
        if (!isWorker) {
          return NextResponse.json(
            { error: "Only workers can complete requests" },
            { status: 403 }
          )
        }
        if (currentRequest.status !== "accepted") {
          return NextResponse.json(
            { error: "Request must be accepted before completion" },
            { status: 400 }
          )
        }
        updateData = { status: "completed" }
        break

      case "cancel":
        if (!isClient) {
          return NextResponse.json(
            { error: "Only clients can cancel requests" },
            { status: 403 }
          )
        }
        if (currentRequest.status !== "pending") {
          return NextResponse.json(
            { error: "Only pending requests can be cancelled" },
            { status: 400 }
          )
        }
        updateData = { status: "cancelled" }
        break

      case "unlock_contact":
        // This action is handled by the database function
        const { data: unlockResult, error: unlockError } = await supabase
          .rpc("unlock_contact_info", {
            request_id: id,
            user_role: isClient ? "client" : "worker",
          })

        if (unlockError) {
          console.error("Error unlocking contact:", unlockError)
          return NextResponse.json(
            { error: "Failed to unlock contact information" },
            { status: 500 }
          )
        }

        if (!unlockResult) {
          return NextResponse.json(
            { error: "Cannot unlock contact. Request may not be accepted." },
            { status: 400 }
          )
        }

        return NextResponse.json({
          success: true,
          message: "Contact information unlocked",
        })

      default:
        return NextResponse.json(
          { error: "Invalid action" },
          { status: 400 }
        )
    }

    // Update the request
    if (Object.keys(updateData).length > 0) {
      const { data: updatedRequest, error: updateError } = await supabase
        .from("booking_requests")
        .update(updateData)
        .eq("id", id)
        .select()
        .single()

      if (updateError) {
        console.error("Error updating booking request:", updateError)
        return NextResponse.json(
          { error: "Failed to update booking request" },
          { status: 500 }
        )
      }

      // TODO: Send notifications based on action
      // For example: client notification when request is accepted

      return NextResponse.json({
        success: true,
        data: updatedRequest,
      })
    }

    return NextResponse.json({
      success: true,
      message: "Action completed successfully",
    })
  } catch (error) {
    console.error("Booking request update error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = createClient()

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

    const { data: bookingRequest, error } = await supabase
      .from("booking_requests")
      .select(`
        *,
        client:auth.users!client_id(id, email, raw_user_meta_data),
        worker:worker_profiles!worker_id(id, display_name, city, rating, verified),
        category:categories!category_slug(slug, title, short_title, visit_charge),
        sub_service:sub_services!sub_service_id(id, label, description)
      `)
      .eq("id", id)
      .single()

    if (error) {
      console.error("Error fetching booking request:", error)
      return NextResponse.json(
        { error: "Failed to fetch booking request" },
        { status: 500 }
      )
    }

    if (!bookingRequest) {
      return NextResponse.json(
        { error: "Booking request not found" },
        { status: 404 }
      )
    }

    // Check if user is authorized to view this request
    const isClient = bookingRequest.client_id === user.id
    const isWorker = bookingRequest.worker_id === user.id

    if (!isClient && !isWorker) {
      return NextResponse.json(
        { error: "Not authorized to view this request" },
        { status: 403 }
      )
    }

    // Get phone numbers if contact is unlocked
    let clientPhone = null
    let workerPhone = null

    if (bookingRequest.contact_unlocked) {
      const { data: clientPhoneData } = await supabase
        .rpc("get_user_phone_number", {
          target_user_id: bookingRequest.client_id,
          booking_request_id: id,
        })

      const { data: workerPhoneData } = await supabase
        .rpc("get_user_phone_number", {
          target_user_id: bookingRequest.worker_id,
          booking_request_id: id,
        })

      clientPhone = clientPhoneData
      workerPhone = workerPhoneData
    }

    return NextResponse.json({
      success: true,
      data: {
        ...bookingRequest,
        clientPhone,
        workerPhone,
      },
    })
  } catch (error) {
    console.error("Booking request fetch error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
