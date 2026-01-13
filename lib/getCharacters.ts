import type {CharactersPayload} from "@/types/types";

const API_URL = "http://localhost:3000/api/characters?delay=2500&page=1";

async function fetchJson(url: string, init?: RequestInit): Promise<CharactersPayload>{

    const res = await fetch(url, init);

    if (!res.ok) throw new Error("Failed to fetch characters");
    return res.json();
}

export function getCharactersSSR() {
    return fetchJson(API_URL, {cache: "no-store"});
}

export function getCharactersSSG() {
    return fetchJson(API_URL);
}

export function getCharactersISR() {
    return fetchJson(API_URL,
        {
            next: {revalidate: 10}
        }
    );
}


