import styled from "styled-components";

export const CopyWrapper = styled.div`
    position: relative;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    width: fit-content;
`

export const CopiedTooltip = styled.div`
    position: absolute;
    background: rgba(161, 170, 198, 1);
    border-radius: 24px;
    color: #fff;
    padding: 4px;
    right: -80px;
    font-size: 10px;
`