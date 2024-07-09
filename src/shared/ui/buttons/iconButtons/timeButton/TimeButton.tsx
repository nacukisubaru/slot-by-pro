import { FC } from "react";
import time from 'assets/icons/time-icon.svg';
import { Flex } from "shared/ui/flex";
import styled from "styled-components";
import { Container } from "./styles";

interface TimeButtonProps {
    onClick: () => void
    text: string
}

const Image = styled.img`
    height: 24px;
`;

const ImageContainer = styled.div`
  height: 27px;
`;

export const TimeButton: FC<TimeButtonProps> = ({onClick, text}) => {
    return (
        <Container onClick={onClick}>
            <Flex $direction="column" $alignItems="center" $cursor="pointer" $padding="3px">
                <ImageContainer>
                    <Image role="image" src={time} />
                </ImageContainer>
                <div>{text}</div>
            </Flex>
        </Container>
    );
}