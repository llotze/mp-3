import styled from "styled-components";

const Main = styled.main`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 10vw;
    margin-top: 5vh;
    text-align: center;
    margin-bottom: 10vh;

    @media (max-width: 750px) {
        margin-top: 2.5vh;
        margin-right: auto;
    }
`;

const CenterTitle = styled.h2`
    text-align: center;
    font-size: 32px;
    margin-top: 10vh;
    margin-bottom: 3vh;
    font-weight: normal;
    width: 100%;
    display: block;

    @media (max-width: 750px) {
        margin: 0;
    }
`;

const InterestsList = styled.div`
    display: flex;
    gap: 2vw;
    justify-content: center;
    flex-wrap: wrap;
`;

const InterestCard = styled.div`
    max-width: 300px;
    box-shadow: 4px 8px 20px 0px rgba(0, 0, 0, 0.25);
    border-radius: 12px;
    padding: 10px 0;
    margin: 3vh 0;
    transition: box-shadow 0.2s, transform 0.2s;

    &:hover {
        box-shadow: 6px 12px 28px 0px rgba(0, 0, 0, 0.35);
        transform: translateY(-4px);
    }
`;

const InterestText = styled.p`
    padding: 12px 20px;
`;

export default function Interests() {
    return (
        <Main>
            <CenterTitle>Interests</CenterTitle>
            <InterestsList>
                <InterestCard>
                    <h3>Coding</h3>
                    <InterestText>
                        Coding enables me to design and implement solutions across the full stack, 
                        from user interfaces to backend systems.<br /><br />
                        I am experienced with JavaScript, Python, and TypeScript, and regularly work with frameworks 
                        such as React, Node.js, and Next.js.<br /><br />
                        My projects include developing multi-tenant SaaS platforms, automated billing systems, digital document workflows, 
                        and secure authentication features. I have integrated APIs like Stripe and DocuSign, and built responsive web applications using Prisma and Tailwind CSS.<br /><br />
                    </InterestText>
                </InterestCard>
                <InterestCard>
                    <h3>PC Building & Tech</h3>
                    <InterestText>
                        I have a strong interest in computer hardware and technology, and I regularly keep up with the latest advancements in PC components and accessories.<br /><br />
                        I enjoy customizing both hardware and software to optimize performance
                        and create a personalized experience, from selecting parts to fine-tuning system aesthetics and settings.<br /><br />
                        My experience includes building my own PC from the ground up, troubleshooting hardware issues, 
                        and assisting others with their builds. I am currently planning and saving for my next custom build to further enhance my setup.
                    </InterestText>
                </InterestCard>
                <InterestCard>
                    <h3>Design & Art</h3>
                    <InterestText>
                        As a full stack developer, I appreciate that web development allows me to not only build robust functionality 
                        but also craft visually appealing and personalized frontends. <br /><br />
                        I enjoy the creative freedom and nearly unlimited customizability that comes with designing user interfaces, 
                        making each project unique.<br /><br />
                        Beyond coding, I have always enjoyed art in the traditional sense; drawing and painting have been creative outlets for me, 
                        even though I now spend most of my time on technology-focused pursuits.
                    </InterestText>
                </InterestCard>
            </InterestsList>
        </Main>
    );
}