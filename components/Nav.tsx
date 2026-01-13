"use client";

import Link from 'next/link';
import styled from "styled-components";
import {usePathname} from "next/navigation";

const StyledUl=styled.ul`
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    width: 80%;
    margin: 0 auto;
`;

const StyledLi=styled.li<{$current:boolean}>`
    border: 5px solid darkred;
    padding: 2% 5%;
    background-color: ${(props)=>props.$current?`yellow`:`burlywood`};
`;

const StyledLink=styled(Link)`
    text-decoration: none;
    color: darkblue;
    font-size: calc(2px + 2vw);
`;

export default function Nav() {
    const currentPath=usePathname();
    return (
        <nav>
            <StyledUl>
                <StyledLi $current={currentPath===`/`}>
                    <StyledLink href={`/`}>CSR</StyledLink>
                </StyledLi>
                <StyledLi $current={currentPath===`/ssr`}>
                    <StyledLink href={`/ssr`}>SSR</StyledLink>
                </StyledLi>
                <StyledLi $current={currentPath===`/ssg`}>
                    <StyledLink href={`/ssg`}>SSG</StyledLink>
                </StyledLi>
                <StyledLi $current={currentPath===`/isr`}>
                    <StyledLink href={`/isr`}>ISR</StyledLink>
                </StyledLi>
            </StyledUl>
        </nav>
    );
}