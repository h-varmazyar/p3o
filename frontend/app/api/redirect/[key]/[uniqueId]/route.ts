import { NextRequest, NextResponse } from "next/server"
import { API_BASE_URL } from "@/lib/api-config"

export async function GET(
  request: NextRequest,
  { params }: { params: { key: string; uniqueId: string } }
) {
  const { key, uniqueId } = params

  try {
    const response = await fetch(`${API_BASE_URL}/v1/links/${key}/${uniqueId}`)

    if (!response.ok) {
      return NextResponse.json(
        { error: `API request failed with status: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()

    if (data?.Success && data?.Message && typeof data.Message.url === "string") {
      return NextResponse.json({ url: data.Message.url })
    }

    return NextResponse.json({ error: "No redirect URL found in response" }, { status: 404 })
  } catch (error) {
    console.error("Proxy redirect fetch failed:", error)
    return NextResponse.json(
      { error: "Failed to fetch redirect URL" },
      { status: 502 }
    )
  }
}
