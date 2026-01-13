import {NextResponse} from "next/server";

function sleep(ms: number) {
    return new Promise((r) => setTimeout(r, ms));
}

export async function GET(req: Request) {
    const {searchParams} = new URL(req.url);
    const delayMs = Number(searchParams.get("delay") ?? "2500");
    const page = Number(searchParams.get("page") ?? "1");

    await sleep(delayMs);

    const upStream = await fetch(
        `https://rickandmortyapi.com/api/character?page=${page}`,
        {cache: "no-store"}
    );

    if (!upStream.ok) {
        return NextResponse.json({ error: "Upstream failed" }, { status: 502 });
    }

    const data = await upStream.json();

    return NextResponse.json({
        fetchedAtISO: new Date().toISOString(),
        page,
        delayMs,
        results: data.results,
    });
}


