import { PROFILE_DATA } from "@shared/utils/profile";

export async function GET() {
  return new Response(
    JSON.stringify({
      status: "success",
      data: PROFILE_DATA,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
