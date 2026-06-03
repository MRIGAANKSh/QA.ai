import { db, repositories } from "@/db";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      repo_id,
      user_id,
      name,
      full_name,
      private: isPrivate,
      html_url,
      description,
      updated_at,
      owner,
    } = body;

    if (!repo_id || !user_id || !name || !full_name) {
      return NextResponse.json(
        { error: "Required fields are missing" },
        { status: 400 }
      );
    }

    const result = await db.insert(repositories).values({
      userId: user_id,
      repoId: repo_id,
      name,
      fullName: full_name,
      private: isPrivate ? 1 : 0,
      htmlUrl: html_url,
      description,
      updatedAt: new Date(updated_at),
      owner,
    });

    return NextResponse.json({
      success: true,
      message: "Repository saved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error saving repository:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to save repository",
      },
      { status: 500 }
    );
  }
}


export async function GET(req:NextRequest){
const {searchParams}=new URL(req.url);
const userId=searchParams.get("userId");

const result=await db.select().from(repositories).where(
  //@ts-ignore
  eq(repositories.userId,userId??0)
)

return NextResponse.json(result);

}