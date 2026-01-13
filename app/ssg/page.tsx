import Image from "next/image";
import {getCharactersSSG} from "@/lib/getCharacters";
import {Character} from "@/types/types";

export const dynamic = "force-static";

export default async function SSG() {
    const data = await getCharactersSSG();

    return (
        <>
            <h2>SSG</h2>

            <p>
                Rendered on server at:
                <span>
                    {
                        new Date(data.fetchedAtISO).toLocaleTimeString()
                    }
                </span>
            </p>

            {
                data.results.map((char: Character) =>
                    (
                        <div key={char.id}>
                            <h5>{char.name}</h5>
                            <Image
                                src={char.image}
                                alt={char.name}
                                width={300}
                                height={300}
                            />
                        </div>
                    )
                )
            }
        </>
    );
}

