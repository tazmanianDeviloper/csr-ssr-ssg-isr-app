import Image from "next/image";
import {Character} from "@/types/types";
import {getCharactersSSR} from "@/lib/getCharacters";

export const dynamic="force-dynamic";

export default async function SSR() {

    const data = await getCharactersSSR();

    return (
        <>
            <h2>SSR</h2>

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




