import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(request, { params }) {
  try {
    const { shareId } = await params;

    // Validate the share ID before querying Supabase.
    if (!shareId || !UUID_REGEX.test(shareId)) {
      return NextResponse.json(
        { error: "Shared roadmap not found." },
        { status: 404 },
      );
    }

    const supabase = await createClient();

    const { data, error } = await supabase.rpc("get_shared_roadmap", {
      p_share_id: shareId,
    });

    if (error) {
      console.error("Shared roadmap fetch error:", error.message);

      return NextResponse.json(
        { error: "Unable to retrieve shared roadmap." },
        { status: 500 },
      );
    }

    // Private, unpublished, or invalid share IDs return no data.
    if (!data) {
      return NextResponse.json(
        { error: "Shared roadmap not found." },
        { status: 404 },
      );
    }

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Shared roadmap API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 },
    );
  }
}
