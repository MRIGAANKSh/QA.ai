import { db, TestCasesTable } from "@/db";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {

  try {

    const {
      title,
      description,
      targetRoute,
      expectedResult,
      repoId,
      testCaseId
    } = await req.json();


    if (!testCaseId) {
      return NextResponse.json(
        { error: "Test case id missing" },
        { status: 400 }
      );
    }


    const result = await db
      .update(TestCasesTable)
      .set({
        title,
        description,
        targetRoute,
        expectedResult,
        repoId
      })
      .where(eq(TestCasesTable.id, testCaseId))
      .returning();


    return NextResponse.json(result[0]);


  } catch(error) {

    console.log(error);

    return NextResponse.json(
      { error:"Update failed" },
      { status:500 }
    );
  }
}