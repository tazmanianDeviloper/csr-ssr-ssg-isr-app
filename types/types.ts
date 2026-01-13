
type Origin={
    url:string,
}

export type Character = {
    id:number,
    name: string,
    origin:Origin,
    image:string
}

export type CharactersPayload={
    fetchedAtISO: string;
    page: number;
    delayMs: number;
    results: Character[];
};