import { styled } from "styled-components";
import icon from "../../assets/icons/magnifying-glass.png";
import { HOST } from "shared/consts/https";

export const Input = styled.input`
    border-width: 1px;
    border-radius: 5px;
    height: 28px;
    border: 1px solid #DDDDDD;
    padding-left: 40px;
    &:focus {
        outline: none;
    }

    @media (min-width: 1080px) {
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
        bottom: 5%;
        left: -1%;
    }
`;