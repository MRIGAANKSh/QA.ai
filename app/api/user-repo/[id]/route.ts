import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { repositories } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await db
      .delete(repositories)
      .where(eq(repositories.id, Number(id)));

    return NextResponse.json({
      success: true,
      message: "Repository deleted successfully",
    });
  } catch (error) {
    console.error("Delete Repo Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete repository",
      },
      { status: 500 }
    );
  }
}