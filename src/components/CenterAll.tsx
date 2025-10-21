import styled from "styled-components";

const CenterAll = styled.div`
    display: flex;
    flex-direction: row;
    flex: 1 1 auto;
    align-items: stretch;
    width: 100%;

    @media (max-width: 750px) {
        flex-direction: column;
        align-items: center;
        text-align: center;
        min-height: auto;
    }
`;

export default CenterAll;