import { createGlobalStyle, css } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    body {
        margin: 0;
        background: #F3F4F7;
        color: black;

        ${import.meta.env.VITE_STYLES_DARK && css`
            background: unset;
            color: white;
        `}
    }

    
    .rdp {
        --rdp-accent-color: #7747ff;
        position: absolute;
        background: white;
        box-shadow: 0px 4px 12px -3px #8f8f8f;
        border-radius: 5px;
        z-index: 2;
    }

`;