import styled from "styled-components";

interface SlotHour {
    $isOpenSlot: boolean
}

export const Timeslot = styled.div<SlotHour>`
    position: absolute;
    bottom: 22px;
    padding: ${props => props.$isOpenSlot ? '0 77px' : '0 27px'};
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
`;