import styled from "styled-components";

const Main = styled.main`
    align-items: center;
    margin-top: 5vh;
    margin-right: 8vw;
    margin-bottom: 15vh;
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

const StyledHeader = styled.h2`
    font-style: italic;
`;

const StyledH3 = styled.h3`
    margin: 3vh 0;
`;

const StyledP = styled.p`
    line-height: 1.4;
`;

export default function Education() {
    return (
        <Main>
        <CenterTitle>Education</CenterTitle>
        <EducationInfo>
            <EdSection>
                <StyledHeader as="h2">Boston University</StyledHeader>
                <StyledP>Major: Computer Science</StyledP>
                <StyledP>Minor: Business Administration and Management</StyledP>
                <StyledP>Boston, MA 02215</StyledP>
                <StyledP>Expected Graduation: Fall 2026</StyledP>
            </EdSection>
            <EdSection>
                <StyledHeader as="h2">Completed</StyledHeader>
                <StyledH3>CAS CS103</StyledH3>
                <StyledP>Introduction to Internet Technologies and Web Programming</StyledP>
                <StyledP>Intro to Web Development Course</StyledP>
                <StyledP>Completed: Spring 2023</StyledP>
                <StyledH3>CAS CS411</StyledH3>
                <StyledP>Software Engineering</StyledP>
                <StyledP>Conceptual Software Engineering Course</StyledP>
                <StyledP>Completed: Spring 2025</StyledP>
                <StyledH3>CAS CS440</StyledH3>
                <StyledP>Introduction to Artificial Intelligence</StyledP>
                <StyledP>Intro to AI Course</StyledP>
                <StyledP>Completed: Spring 2025</StyledP>
            </EdSection>
                <RightSection as={EdSection}>
                    <StyledHeader as="h2">In Progress</StyledHeader>
                    <StyledH3>CAS CS391</StyledH3>
                    <StyledP>Topics in Computer Science</StyledP>
                    <StyledP>Intro to Web Development Course</StyledP>
                    <StyledP>Expected Completion: Fall 2025</StyledP>
                    <StyledH3>CAS CS412</StyledH3>
                    <StyledP>Full-Stack Application Design</StyledP>
                    <StyledP>Full-Stack Development Course</StyledP>
                    <StyledP>Expected Completion: Fall 2025</StyledP>
                    <StyledH3>XC391</StyledH3>
                    <StyledP>Spark! Innovation Program</StyledP>
                    <StyledP>Hands-on Tech Projects</StyledP>
                    <StyledP>Expected Completion: Fall 2025</StyledP>
                </RightSection>
            </EducationInfo>
        </Main>
    );
}