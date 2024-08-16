import styled from "styled-components";

interface TagContainerProps {
    $background?: string
}

export const TagContainer = styled.div<TagContainerProps>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 5px 12px;
    gap: 8px;
    background: ${props => props.$background || 'white'};
    border-radius: 24px;
`;
