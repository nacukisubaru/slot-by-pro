import { Flex } from "shared/ui/flex";
import { SelectValue } from "shared/ui/select/selectValue";
import { Container, Label } from "./styles";
import { Typography } from "shared/ui/typography";

export const SelectDateTime = () => {
    return (      
        <>
            <Flex $gap="6px" $justify="space-between">
                <Container>
                    <Label htmlFor="date-select">
                        <Typography mode={"small"}>Дата</Typography>
                    </Label>
                    <SelectValue
                        options={[
                            { value: '26.06.2024', label: '26.06.2024' },
                            { value: '27.06.2024', label: '27.06.2024' },
                            { value: '28.06.2024', label: '28.06.2024' },
                        ]}
                        defaultValue={{ value: '26.06.2024', label: '26.06.2024' }}
                    />
                </Container>

                <Container>
                    <Label htmlFor="time-select">
                        <Typography mode={"small"}>Время</Typography>
                    </Label>
                    <SelectValue
                        options={[
                            { value: '13:00', label: '13:00' },
                            { value: '13:15', label: '13:15' },
                            { value: '14:00', label: '14:00' },
                        ]}
                        defaultValue={{ value: '13:00', label: '13:00' }}
                    />
                </Container>
            </Flex>
        </>
    );
}