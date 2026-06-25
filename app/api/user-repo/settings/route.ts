import { db, repositories } from "@/db";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    const {repoId,userId,target_domain,globalinstruction}=await req.json()

    const result=await db.update(repositories).set({
        targetDomain:target_domain,
        globalinstruction:globalinstruction
    }).where(eq(repositories.repoId,repoId))

    return NextResponse.json(result)
}