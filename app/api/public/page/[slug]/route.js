import { NextResponse } from "next/server";
import { pageBySlug } from "@/lib/mock-data";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const page = pageBySlug[slug];

  if (!page || page.active === false) {
    return NextResponse.json({ message: "Page not found" }, { status: 404 });
  }

  return NextResponse.json(page);
}
