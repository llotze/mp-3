import styled from "styled-components";

const HomeFlex = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    width: 100vw;
    flex-direction: row;
    margin-top: 5vh;
    margin-bottom: 10vh;

    @media (max-width: 750px) {
        flex-direction: column;
        min-height: auto;
        padding-top: 4vh;
        margin-bottom: 10vh;
    }
`;

const ProfileImg = styled.img`
    width: 20vw;
    min-width: 150px;
    margin-right: 4vw;

    @media (max-width: 750px) {
        margin-right: 0;
        margin-bottom: 2vh;
    }
`;

const Content = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    max-width: 35vw;

    @media (max-width: 750px) {
        align-items: center;
        max-width: 90vw;
    }
`;

const MainTitle = styled.h1`
    margin: 20px 0;
    font-size: calc(32px + 3vw);
    min-width: 350px;
    color: rgb(163, 31, 31);
    font-weight: normal;
    font-style: italic;
    font-family: Arial, sans-serif;
    text-align: left;

    @media (max-width: 750px) {
        text-align: center;
    }
`;

const SubTitle = styled.h2`
        margin: 20px 0;
        font-size: calc(20px + 0.3vw);
        min-width: 300px;

    @media (max-width: 750px) {
        text-align: center;
    }
`;

const Paragraph = styled.p`
    min-width: 250px;
    padding: 2px 0;
    line-height: 1.6;
    color: rgb(214, 214, 214);
    font-family: Arial, sans-serif;
    text-align: left;

    @media (max-width: 750px) {
        text-align: center;
    }
`;

export default function Home() {
    return (
        <HomeFlex>
            <ProfileImg src="/images/ascii_image.png" alt="ASCII Profile Photo" />
            <Content>
                <MainTitle>Lucas Lotze</MainTitle>
                <SubTitle>Computer Science Student and Full Stack Developer</SubTitle>
                <Paragraph>
                Senior in the College of Arts and Sciences, specialized in modern web development. Interested in automation, design and delivering real value through technology.
                </Paragraph>
            </Content>
        </HomeFlex>
    );
}