import Image from "next/image";
import {getCharactersISR} from "@/lib/getCharacters";
import {Character} from "@/types/types";

export const revalidate = 10;

export default async function ISR() {

    const data = await getCharactersISR();

    return (
        <>

            <h2>ISR</h2>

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


