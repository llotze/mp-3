import styled from "styled-components";

const StyledFooter = styled.footer`
    text-align: center;
    padding: 2vh 0;
    background-color: rgb(40, 40, 40);

    @media (max-width: 750px) {
        margin-top: auto;
    }
`;

const FooterLink = styled.a`
    text-decoration: none;
    color: rgb(163, 31, 31);

    &:hover {
        color: rgb(129, 0, 0);
    }
`;

export default function Footer() {
    return (
        <StyledFooter>
            © 2025 <FooterLink href="https://llotze.github.io/portfolio" target="_blank" rel="noopener">Lucas Lotze</FooterLink>.
            All rights reserved. <FooterLink href="credits.html" target="_blank" rel="noopener">Credits</FooterLink>
        </StyledFooter>
    );
}