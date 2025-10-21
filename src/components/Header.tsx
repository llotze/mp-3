import styled from "styled-components";

const StyledHeader = styled.header`
    padding: 2vh 0;
    background-color: rgb(40, 40, 40);
    align-items: left;

    @media (max-width: 750px) {
        width: 100%;
        text-align: center;
    }
`;

const Name = styled.h1`
    margin: 0 1vw 0 3vw;
    font-size: 20px;
    display: inline;
    color: rgb(214, 214, 214);
    font-style: normal;
    font-weight: bold;

    @media (max-width: 750px) {
        margin: 0;
        text-align: center;
        display: block;
        font-size: 24px;
        margin-bottom: 10px;
    }
`;

const Job = styled.p`
    font-size: 16px;
    font-weight: normal;
    font-style: italic;
    color: gray;
    display: inline;

    @media (max-width: 750px) {
        display: block;
        text-align: center;
        font-size: 18px;
        margin-bottom: 10px;
    }
`;

export default function Header() {
    return (
        <StyledHeader>
            <Name>Lucas Lotze</Name>
            <Job>Software Developer</Job>
        </StyledHeader>
    );
}