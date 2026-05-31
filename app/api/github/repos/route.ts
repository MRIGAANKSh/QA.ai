import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("gh-token")?.value;

  if (!token) {
    return NextResponse.json(
      { error: "GitHub token not found" },
      { status: 401 }
    );
  }

  const allRepos: any[] = [];
  let page = 1;

  try {
    while (true) {
      const res = await fetch(
        `https://api.github.com/user/repos?per_page=100&page=${page}&sort=updated`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
          },
        }
      );

      if (!res.ok) {
        const error = await res.text();

        console.log("GitHub Status:", res.status);
        console.log("GitHub Error:", error);

        return NextResponse.json(
          {
            error: "GitHub API Error",
            status: res.status,
            details: error,
          },
          { status: res.status }
        );
      }

      const repos = await res.json();

      if (!Array.isArray(repos) || repos.length === 0) {
        break;
      }

      allRepos.push(...repos);
      page++;
    }

    return NextResponse.json(
      allRepos.map((r) => ({
        id: r.id,
        name: r.name,
        full_name: r.full_name,
        private: r.private,
        html_url: r.html_url,
        description: r.description,
        updated_at: r.updated_at,
        language: r.language,
        default_branch: r.default_branch,
        owner: r.owner?.login,
      }))
    );
  } catch (error) {
    console.error("Server Error:", error);

    return NextResponse.json(
      {
        error: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}