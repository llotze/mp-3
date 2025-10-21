import styled from "styled-components";
import { useState } from "react";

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
    justify-content: center;
    text-align: center;
    width: 100%;
    height: 100%;
    margin-top: 10vh;
    margin-right: 10vw;
    margin-bottom: 25vh;
`;

const CenterTitle = styled.h2`
    text-align: center;
    font-size: 32px;
    margin-bottom: 5vh;
    font-weight: normal;
    width: 100%;
    display: block;

    @media (max-width: 750px) {
        margin: 0;
        margin-bottom: 3vh;
    }
`;

const CalculatorContainer = styled.div`
    max-width: 400px;
    width: 90vw;
    padding: 2vw 2vw 0 2vw;
    background: #232323;
    border-radius: 16px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const Inputs = styled.div`
    display: flex;
    gap: 2vw;
    margin-bottom: 3vh;
    width: 100%;
    justify-content: center;
`;

const Input = styled.input`
    padding: 1vh 1vw;
    font-size: calc(14px + 0.5vw);
    border-radius: 6px;
    border: 1px solid #444;
    width: 40vw;
    max-width: 160px;
    background: #181818;
    color: #f0f0f0;
    box-sizing: border-box;
`;

const Buttons = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 2vw;
    margin-bottom: 3vh;
    justify-content: center;
    width: 100%;
`;

const Button = styled.button`
    padding: 1vh 2vw;
    margin-bottom: 1vh;
    font-size: calc(18px + 0.5vw);
    border: none;
    border-radius: 6px;
    background: #3a3a3a;
    color: #fff;
    cursor: pointer;
    min-width: 60px;

    &:hover {
        background: #5a5a5a;
    }
`;

const ClearButton = styled(Button)`
    background: #b22222;
    color: #fff;
    margin-top: 5vh;
    margin-bottom: 5vh;
`;

const Output = styled.h3`
    min-height: 2em;
    font-size: calc(22px + 0.8vw);
    margin-top: 2vh;
`;

export default function Projects() {
    const [first, setFirst] = useState<string>("");
    const [second, setSecond] = useState<string>("");
    const [output, setOutput] = useState<string>("");

    return (
        <CenterPage>
            <Main>
                <CenterTitle>Calculator Project</CenterTitle>
                <CalculatorContainer>
                    <Inputs>
                        <Input
                        type="text"
                        value={first}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFirst(e.target.value)}
                        placeholder="First Number"
                        />
                        <Input
                        type="text"
                        value={second}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSecond(e.target.value)}
                        placeholder="Second Number"
                        />
                    </Inputs>
                    <Buttons>
                        <Button onClick={() => setOutput(String(Number(first) + Number(second)))}> + </Button>
                        <Button onClick={() => setOutput(String(Number(first) - Number(second)))}> - </Button>
                        <Button onClick={() => setOutput(String(Number(first) * Number(second)))}> * </Button>
                        <Button onClick={() => setOutput(Number(second) === 0 ? "Cannot divide by zero" : String(Number(first) / Number(second)))}> / </Button>
                        <Button onClick={() => setOutput(String(Math.pow(Number(first), Number(second))))}> ** </Button>
                    </Buttons>
                    <Output>{output}</Output>
                    <ClearButton onClick={() => { setFirst(""); setSecond(""); setOutput(""); }}> Clear </ClearButton>
                </CalculatorContainer>
            </Main>
        </CenterPage>
    );
}