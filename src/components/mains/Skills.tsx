import styled from "styled-components";

const CenterPage = styled.div`
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
`;

const Main = styled.main`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 10vw;
    margin-bottom: 10vh;
`;

const CenterTitle = styled.h2`
    text-align: center;
    font-size: 32px;
    margin-top: 10vh;
    margin-bottom: 5vh;
    font-weight: normal;
    color: rgb(202, 202, 202);

    @media (max-width: 750px) {
        margin: auto;
        text-align: center;
    }
`;

const SkillsLogos = styled.div`
    display: flex;
    justify-content: center;
    gap: 2vw;
    flex-wrap: wrap;
    max-width: 400px;
    margin: 0 auto;

    @media (max-width: 750px) {
        margin: 5vh auto;
        width: 100%;
        max-width: 400px;
        justify-content: center;
    }
`;

const Figure = styled.figure`
    box-shadow: 4px 8px 20px 0px rgba(0, 0, 0, 0.25);
    padding: 10px 20px;
    border-radius: 8px;
    text-align: center;

    &:hover {
        box-shadow: none;
        border: solid .5px rgba(0, 0, 0, 0.25);
    }
`;

const SkillLogo = styled.img`
    max-width: 96px;
`;

const FigCaption = styled.figcaption`
    text-align: center;
`;

export default function Skills() {
    return (
        <CenterPage>
            <Main>
                <CenterTitle>Skills</CenterTitle>
                <SkillsLogos>
                    <Figure>
                        <SkillLogo src="/images/javascript_logo.png" alt="Javascript Logo" />
                        <FigCaption>JavaScript</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/typescript_logo.png" alt="Typescript Logo" />
                        <FigCaption>TypeScript</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/reactjs_logo.png" alt="React.js Logo" />
                        <FigCaption>React.js</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/nodejs_logo.png" alt="Node.js Logo" />
                        <FigCaption>Node.js</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/nextjs_logo.png" alt="Next.js Logo" />
                        <FigCaption>Next.js</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/tailwind_logo.png" alt="Tailwind CSS Logo" />
                        <FigCaption>Tailwind CSS</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/python_logo.png" alt="Python Logo" />
                        <FigCaption>Python</FigCaption>
                    </Figure>
                    <Figure>
                        <SkillLogo src="/images/supabase_logo.png" alt="Supabase Logo" />
                        <FigCaption>Supabase</FigCaption>
                    </Figure>
                </SkillsLogos>
            </Main>
        </CenterPage>
    );
}