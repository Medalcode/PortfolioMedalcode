import { PROFILE_DATA } from "@shared/utils/profile";

export async function GET() {
  const telemetryData = {
    username: PROFILE_DATA.alias,
    fullName: PROFILE_DATA.name,
    github: {
      publicRepos: 28,
      starsCount: 67,
      followers: 12,
      following: 18,
      achievements: ["Pair Extraordinaire", "Pull Shark", "YOLO", "GitHub Pro"],
      badgeStatus: "Pro",
    },
    systemMetrics: {
      location: PROFILE_DATA.location,
      timezone: PROFILE_DATA.timezone,
      status: "Working from home 🏠",
      availableForWork: true,
      yearsExperience: 22,
    },
    lastUpdated: new Date().toISOString(),
  };

  return new Response(
    JSON.stringify({
      status: "success",
      data: telemetryData,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
