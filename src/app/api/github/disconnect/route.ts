import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Clear GitHub data from user
    await prisma.user.update({
      where: { id: user.userId },
      data: {
        githubUsername: null,
        githubAccessToken: null,
      },
    });

    // Delete cached repos
    await prisma.gitHubRepo.deleteMany({
      where: { userId: user.userId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("GitHub disconnect error:", error);
    return NextResponse.json(
      { error: "Failed to disconnect GitHub" },
      { status: 500 }
    );
  }
}
