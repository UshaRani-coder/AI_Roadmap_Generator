import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function PATCH(request, { params }) {
  try {
    const { roadmapId } = await params;
    console.log("Received roadmapId:", roadmapId);
    console.log("UUID validation:", UUID_REGEX.test(roadmapId));

    if (!roadmapId || !UUID_REGEX.test(roadmapId)) {
      return NextResponse.json(
        { error: "Invalid roadmap ID." },
        { status: 400 },
      );
    }

    const body = await request.json();

    if (typeof body.isPublic !== "boolean") {
      return NextResponse.json(
        { error: "A valid sharing status is required." },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    // Verify the authenticated user.
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 },
      );
    }

    // Confirm that this roadmap belongs to the current user.
    const { data: roadmap, error: fetchError } = await supabase
      .from("roadmaps")
      .select("id, is_public, share_id, published_at")
      .eq("id", roadmapId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (fetchError) {
      console.error("Roadmap lookup error:", fetchError.message);

      return NextResponse.json(
        { error: "Unable to find roadmap." },
        { status: 500 },
      );
    }

    if (!roadmap) {
      return NextResponse.json(
        { error: "Roadmap not found." },
        { status: 404 },
      );
    }

    // Return the existing link if sharing is already enabled.
    if (body.isPublic && roadmap.is_public && roadmap.share_id) {
      return NextResponse.json({
        isPublic: true,
        shareId: roadmap.share_id,
        publishedAt: roadmap.published_at,
      });
    }

    // Enable or disable sharing.
    const updates = body.isPublic
      ? {
          is_public: true,
          share_id: randomUUID(),
          published_at: new Date().toISOString(),
        }
      : {
          is_public: false,
          share_id: null,
          published_at: null,
        };

    const { data: updatedRoadmap, error: updateError } = await supabase
      .from("roadmaps")
      .update(updates)
      .eq("id", roadmapId)
      .eq("user_id", user.id)
      .select("id, is_public, share_id, published_at")
      .single();

    if (updateError) {
      console.error("Sharing update error:", updateError.message);

      return NextResponse.json(
        { error: "Unable to update sharing settings." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      isPublic: updatedRoadmap.is_public,
      shareId: updatedRoadmap.share_id,
      publishedAt: updatedRoadmap.published_at,
    });
  } catch (error) {
    console.error("Sharing API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 },
    );
  }
}
