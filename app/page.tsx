"use client"

import useSWR from 'swr';
import {Character} from "@/types/types";
import Link from 'next/link'
import Image from "next/image";

export default function CSR(){
    const {data, error} = useSWR("/api/characters?delay=2500&page=1",
        (url) => fetch(url).then((res) => res.json())
    );

    if(!data) return <h2>Loading...</h2>
    if(error) return <h2>Something went wrong</h2>
    return(
        <div className={`flex flex-row justify-between`}>
            {
                data.results.map((char:Character)=>
                    <div key={char.id} className={`w-1/3 border-amber-700`}>
                        <h5>{char.name}</h5>
                        <Image src={char.image} alt={char.name} width={300} height={300}/>
                        <Link href={char.origin.url}>{char.name}</Link>
                    </div>
                )
            }
        </div>
    )
}


