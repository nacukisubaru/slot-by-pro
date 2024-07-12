import { STAFF_COLOR } from "shared/consts";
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

export const Container = styled.div`
    display: flex;
    justify-content: center;
    position: relative;
    gap: 5px;
    cursor: pointer;
    
    border-right: 1px solid  ${STAFF_COLOR};
    padding-right: 7px;

    margin-top: -35px;
    padding-top: 35px;
`;