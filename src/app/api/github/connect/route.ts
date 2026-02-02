import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.redirect(new URL("/login", BASE_URL));
    }

    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");

    if (!code) {
      const githubClientId = process.env.GITHUB_CLIENT_ID;
      const redirectUri = process.env.GITHUB_CALLBACK_URL;
      const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${githubClientId}&redirect_uri=${redirectUri}&scope=read:user,public_repo`;
      return NextResponse.redirect(githubAuthUrl);
    }

    const tokenResponse = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
        }),
      },
    );

    const tokenData = await tokenResponse.json();

    if (tokenData.error) {
      console.error("GitHub token error:", tokenData.error);
      return NextResponse.redirect(
        new URL("/settings?error=github_auth_failed", BASE_URL),
      );
    }

    // Get GitHub user info
    const userResponse = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    });

    const githubUser = await userResponse.json();

    if (!githubUser.login) {
      console.error("Failed to get GitHub user info:", githubUser);
      return NextResponse.redirect(
        new URL("/settings?error=github_auth_failed", BASE_URL),
      );
    }

    // Update user with GitHub info
    await prisma.user.update({
      where: { id: user.userId },
      data: {
        githubUsername: githubUser.login,
        githubAccessToken: tokenData.access_token,
      },
    });

    // Fetch and cache repos
    await fetchAndCacheRepos(user.userId, tokenData.access_token);

    return NextResponse.redirect(
      new URL("/settings?github=connected", BASE_URL),
    );
  } catch (error) {
    console.error("GitHub OAuth error:", error);
    return NextResponse.redirect(
      new URL("/settings?error=github_auth_failed", BASE_URL),
    );
  }
}

async function fetchAndCacheRepos(userId: string, accessToken: string) {
  try {
    const response = await fetch(
      "https://api.github.com/user/repos?sort=updated&per_page=10",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const repos = await response.json();

    if (!Array.isArray(repos)) {
      console.error("Invalid repos response:", repos);
      return;
    }

    // Clear old repos
    await prisma.gitHubRepo.deleteMany({ where: { userId } });

    // Cache new repos
    for (const repo of repos) {
      await prisma.gitHubRepo.create({
        data: {
          userId,
          repoName: repo.name,
          description: repo.description || null,
          stars: repo.stargazers_count || 0,
          forks: repo.forks_count || 0,
          language: repo.language || null,
          url: repo.html_url,
        },
      });
    }
  } catch (error) {
    console.error("Error fetching repos:", error);
  }
}
