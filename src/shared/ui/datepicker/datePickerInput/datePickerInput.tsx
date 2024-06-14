import { IconButton } from "shared/ui/buttons/iconButton";
import { DatePicker } from "../baseDatePicker";
import { DateInput, Container } from "./styles";
import ContainerElementRight from "shared/assets/icons/arrow-right.svg";
import ContainerElementLeft from "shared/assets/icons/arrow-left.svg";
import { Flex } from "shared/ui/flex";

export const DatePickerInput = () => {
    return (
        <Container>
            <Container>
                <DateInput />
                <Flex alignItems="center" justify="space-between" position="absolute" top="1px" width="166px" height="31px">
                    <IconButton iconSrc={ContainerElementLeft} />
                    <div>25 мая  ПН</div>
                    <IconButton iconSrc={ContainerElementRight} />
                </Flex>
            </Container>
            <Container left="-16px">
                <DatePicker />
            </Container>
        </Container >
    );
}