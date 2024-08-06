import { MAIN_COLOR, MAIN_HOVER_COLOR } from "shared/consts";
import { createGlobalStyle, css } from "styled-components";

export const GlobalStyle = createGlobalStyle`
   
    :root {
        font-family: Open Sans;
        font-weight: 400;
        
        color-scheme: light dark;
        color: rgba(255, 255, 255, 0.87);
        background-color: #242424;

        font-synthesis: none;
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
 
    }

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
        border-radius: 24px;
    }

    .rdp-day_selected {
        background: ${MAIN_COLOR};
        
    }

    .rdp-day_selected:hover {
        background: ${MAIN_HOVER_COLOR}
    }

    input {
        font-family: "Roboto", sans-serif;
    }

    ul {
        list-style-type: none;
    }

    a {
        font-weight: 500;
        color: #7747FF;
        text-decoration: inherit;
    }

    a:hover {
        color: #5733bf;
    }

    h1 {
        font-size: 3.2em;
        line-height: 1.1;
    }

    button {
        border: 1px solid transparent;
        font-family: inherit;
        font-size: 15px;
        border-radius: 4px;
        cursor: pointer;
        transition: border-color 0.25s;
        background-color: unset;
    }


    @media (prefers-color-scheme: light) {
        :root {
            color: #213547;
            background-color: #ffffff;
        }
        a:hover {
            color: #5733bf;
        }
    }

    ::-webkit-scrollbar {
        width: 5px;
        height: 5px;
    }

    /* Track */
    ::-webkit-scrollbar-track {
        border-radius: 10px;
    }
    
    /* Handle */
    ::-webkit-scrollbar-thumb {
        background: ${MAIN_COLOR}; 
        border-radius: 10px;
    }
   
`;