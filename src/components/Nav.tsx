import styled from "styled-components";
import { Link } from "react-router-dom";

const StyledNav = styled.nav`
    display: flex;
    flex-direction: column;
    background-color: rgb(56, 56, 56);
    justify-content: center;
    align-self: stretch;

    @media (max-width: 750px) {
        flex-direction: row;
        height: 100%;
        width: 100%;
        margin-bottom: 10vh;
        align-self: auto;
    }
`;

const NavList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 1.5vw;
    list-style: none;
    padding: 0;
    margin: 0 1vw 0 2vw;

    @media (max-width: 750px) {
        flex-direction: row;
        justify-content: center;
        gap: 1vw;
        margin: calc(2px + 2vh) 0vw;
    }
`;

const NavItem = styled.li`
    text-decoration: none;
`;

const NavLink = styled(Link)`
    text-decoration: none;
    color: rgb(214, 214, 214);
    margin-right: 0;
    padding-right: 1vw;

    &:hover {
        color: rgb(163, 31, 31);
    }

    @media (max-width: 750px) {
        color: rgb(214, 214, 214);
        margin-right: 0;
        padding: 0 1vw;
        border-right: solid 1px rgb(214, 214, 214);
    }
    &:last-child {
        border-right: none;
    }
`;

export default function Nav() {
    return (
        <StyledNav>
            <NavList>
                <NavItem><NavLink to="/">Home</NavLink></NavItem>
                <NavItem><NavLink to="/skills">Skills</NavLink></NavItem>
                <NavItem><NavLink to="/education">Education</NavLink></NavItem>
                <NavItem><NavLink to="/experience">Experience</NavLink></NavItem>
                <NavItem><NavLink to="/projects">Projects</NavLink></NavItem>
                <NavItem><NavLink to="/interests">Interests</NavLink></NavItem>
            </NavList>
        </StyledNav>
    );
}