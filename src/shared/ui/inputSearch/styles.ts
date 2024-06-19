import { styled } from "styled-components";
import icon from "../../assets/icons/magnifying-glass.png";
import { HOST } from "shared/consts/https";

export const Input = styled.input`
    border-width: 1px;
    border-radius: 5px;
    height: 37px;
    border: 1px solid #DDDDDD;
    padding-left: 40px;
    font-size: 17px;

    &:focus {
        outline: none;
    }

    /* @media (min-width: 700px) {
        width: 160px;
    }

    @media (min-width: 1000px) {
        width: 380px;
    } */

    @media (min-width: 1200px) {
        width: 600px;
    }

    @media (min-width: 1920px) {
        width: 1100px;
    }
`;

export const InputWrapper = styled.div`
    position:relative;
    &:before {
        content: "";
        background: url(${HOST + icon}) no-repeat 50% 100%;
        height: 50px;
        position: absolute;
        z-index: 1;
        width: 50px;
        bottom: 7px;
        left: -3px;
    }
`;