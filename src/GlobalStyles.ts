import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    * {
        margin: 0;
        box-sizing: border-box;
    }

    html, body, #root {
        height: 100%;
        min-height: 100vh;
    }

    body {
        font-family: Arial, sans-serif;
        background-color: rgb(32, 32, 32);
        color: rgb(214, 214, 214);
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    #root {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        flex: 1;
    }

    main {
        flex: 1;
    }

    h1 {
        margin: 20px 0;
        font-size: calc(32px + 3vw);
        min-width: 350px;
        color: rgb(163, 31, 31);
        font-weight: normal;
        font-style: italic;
    }

    h2 {
        margin: 20px 0;
        font-size: calc(20px + 0.3vw);
        min-width: 300px;
    }

    h3 {
        margin: 10px 0;
        font-size: 1.5em;
    }

    p {
        min-width: 250px;
        padding: 2px 0;
        line-height: 1.6;
    }

    a {
        text-decoration: none;
        color: rgb(163, 31, 31);
    }

    a:hover {
        color: rgb(129, 0, 0);
    }

    footer {
        margin-top: auto;
    }

    @media (max-width: 750px) {
        h1, h2, p {
        text-align: center;
        margin-left: 0;
        margin-right: 0;
        }
        body {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        }
        footer {
        margin-top: auto;
        }
    }
`;

export default GlobalStyles;