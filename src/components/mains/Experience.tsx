import styled from "styled-components";

const Main = styled.main`
    align-items: center;
    margin-top: 5vh;
    margin-right: 8vw;
    margin-bottom: 10vh;
`;

const CenterTitle = styled.h2`
    text-align: center;
    font-size: 32px;
    margin-top: 10vh;
    margin-bottom: 3vh;
    margin-right: 10vw;
    font-weight: normal;
    width: 100%;
    display: block;

    @media (max-width: 750px) {
        margin: 0;
    }
`;

const EducationInfo = styled.div`
    display: flex;
    justify-content: center;
    gap: 3vw;
    text-align: left;
    max-width: 80vw;
    flex-wrap: wrap;
    margin-left: 1vw;

    @media (max-width: 750px) {
        margin: 5vh auto;
    }
    @media (max-width: 1225px) {
        flex-direction: column;
        align-items: center;
    }
`;

const EdSection = styled.div`
    max-width: 300px;
    text-align: center;
`;

const RightSection = styled.div`
    text-align: right;
    @media (max-width: 1225px) {
        text-align: center;
    }
`;

const LeftSection = styled.div`
    text-align: left;
    @media (max-width: 1225px) {
        text-align: center;
    }
`;

const StyledHeader = styled.h2`
    font-style: italic;
`;

const StyledH3 = styled.h3`
    margin: 3vh 0;
`;

const StyledP = styled.p`
    line-height: 1.4;
`;

export default function Experience() {
    return (
        <Main>
            <title>Experience | Resume</title>
            <CenterTitle>Experience</CenterTitle>
            <EducationInfo>
                <LeftSection as={EdSection}>
                    <StyledHeader as="h2">Visa Shadowing</StyledHeader>
                    <StyledP>
                        Shadowing Andres Mociulsky, LAC Marketing Director for Gaming &
                        Metaverse, to gain insight into regional marketing strategies, brand
                        partnerships, and audience engagement within the gaming sector
                    </StyledP>
                    <StyledP>
                        Observing how Visa aligns product positioning and go-to market
                        strategies with evolving trends in digital entertainment and immersive
                        platforms across Latin America and the Caribbean.
                    </StyledP>
                    <StyledP>July 28, 2025 – September 4, 2025</StyledP>
                </LeftSection>
                <EdSection>
                    <StyledHeader as="h2">AperturePM</StyledHeader>
                    <StyledP>Aperture Property Management</StyledP>
                    <StyledP>
                        Multi-tenant SaaS platform built from scratch from concept to
                        production in under 30 days.
                    </StyledP>
                    <StyledP>
                        Streamlines property management through automation, featuring secure
                        tenant portals, automated billing systems, and digital document
                        workflows.
                    </StyledP>
                    <StyledP>May 22 – June 18, 2025</StyledP>
                    <StyledH3>Tech Stack</StyledH3>
                    <StyledP>
                        Next.js | Node.js | React | PostgreSQL | Prisma ORM | Tailwind CSS |
                        Stripe API | DocuSign API | Supabase | Railway | Nodemailer |
                        NextAuth
                    </StyledP>
                    <StyledH3>In Production</StyledH3>
                    <StyledP>
                        <a
                        href="https://aperturepm.com"
                        target="_blank"
                        rel="noopener"
                        >
                        AperturePM
                        </a>
                    </StyledP>
                    <StyledP>Demo Accounts</StyledP>
                    <StyledP>
                        Emails: admin@demo.com | tenant@demo.com <br />Password: 123456
                    </StyledP>
                </EdSection>
                <RightSection as={EdSection}>
                    <StyledHeader as="h2">GreenBenchmarks</StyledHeader>
                    <StyledP>GreenCloud® Full-Stack Developer Internship</StyledP>
                    <StyledP>
                        Designing and developing a web-based dashboard to help organizations
                        communicate their climate impact and sustainability metrics.
                    </StyledP>
                    <StyledP>
                        Built the entire GreenBenchmarks platform full stack, writing all the
                        code for the user-facing onboarding, QRT link generation, and emissions
                        sharing features myself.
                    </StyledP>
                    <StyledP>July 9, 2025 – August 31, 2025</StyledP>
                    <StyledH3>Tech Stack</StyledH3>
                    <StyledP>Next.js | React | PostgreSQL | Prisma ORM | TypeScript | Tailwind CSS</StyledP>
                    <StyledH3>MVP Complete</StyledH3>
                    <StyledP>Not currently in production</StyledP>
                </RightSection>
            </EducationInfo>
        </Main>
    );
}