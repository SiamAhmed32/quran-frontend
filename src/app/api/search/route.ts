import { NextRequest, NextResponse } from "next/server";

const DEFAULT_BACKEND_URL = "http://localhost:5000";
const MAX_ATTEMPTS = 3;

function getBackendUrl() {
  const configured =
    process.env.QURAN_BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_BACKEND_URL;

  return configured.replace(/\/+$/, "");
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const backendUrl = getBackendUrl();
  const targetUrl = `${backendUrl}/api/search?${searchParams.toString()}`;

  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(targetUrl, {
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      });

      const bodyText = await response.text();

      if (response.status >= 500 && attempt < MAX_ATTEMPTS) {
        await wait(700 * attempt);
        continue;
      }

      return new NextResponse(bodyText, {
        status: response.status,
        headers: {
          "content-type": response.headers.get("content-type") || "application/json",
        },
      });
    } catch (error) {
      lastError = error;

      if (attempt < MAX_ATTEMPTS) {
        await wait(700 * attempt);
      }
    }
  }

  console.error("Search proxy failed:", lastError);

  return NextResponse.json(
    {
      success: false,
      error: "Search service is temporarily unavailable",
    },
    { status: 502 }
  );
}
