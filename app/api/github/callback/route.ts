import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const code = req.nextUrl.searchParams.get('code');

    if (!code) {
        return NextResponse.redirect(new URL('/workspace?error=missing_code', req.url))


    }

    const res = await fetch('https://github.com/login/oauth/access_token', {
        method: "POST",
        headers: { 'content-type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
            client_id: process.env.GITHUB_CLIENT_ID!,
            client_secret: process.env.GITHUB_CLIENT_SECRET!,
            code

        })
    })


    const data = await res.json()
    const token = data.access_token;
    console.log("FULL GITHUB RESPONSE");
    console.log(JSON.stringify(data, null, 2));
    console.log("GitHub token response:", data);
console.log("Access Token:", data.access_token);
console.log("Token Type:", data.token_type);

    console.log("GitHub token response:", data);


    if (!token) {
        return NextResponse.redirect(new URL('/workspace?error=token_exchange', req.url))


    }

    const response = NextResponse.redirect(new URL('/workspace', req.url));

    //store token

    response.cookies.set('gh-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 30,
        path: '/',
        sameSite: 'lax',

    });


    return response;


}