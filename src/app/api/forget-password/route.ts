import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${process.env.API}/auth/forgotPasswords`, {
      method: "POST",
      body: JSON.stringify({ email }),
      headers: { "Content-Type": "application/json" },
    });

    let payload: any;
    try {
      payload = await response.json();
    } catch {
      const text = await response.text();
      return NextResponse.json(
        { success: false, message: text },
        { status: response.status || 500 }
      );
    }

    if (response.ok) {
      return NextResponse.json({ success: true, ...payload });
    } else {
      return NextResponse.json(
        { success: false, ...payload },
        { status: response.status }
      );
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message || "Server error" },
      { status: 500 }
    );
  }
}
