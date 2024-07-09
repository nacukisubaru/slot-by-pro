import { FC } from "react";
import { Flex } from "shared/ui/flex";
import styled from "styled-components";
import { Container } from "./styles";
import { Time } from "../../icons/time";

interface TimeButtonProps {
    onClick: () => void
    text: string
}

const ImageContainer = styled.div`
  height: 27px;
`;

export const TimeButton: FC<TimeButtonProps> = ({onClick, text}) => {
    return (
        <Container onClick={onClick}>
            <Flex $direction="column" $alignItems="center" $cursor="pointer" $padding="3px">
                <ImageContainer>
                    <Time />
                </ImageContainer>
                <div>{text}</div>
            </Flex>
        </Container>
    );
}