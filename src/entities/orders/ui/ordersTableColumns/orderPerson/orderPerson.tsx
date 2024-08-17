import { Person } from "entities/person";
import { FC } from "react";
import { Flex } from "shared/ui/flex";
import { Truncate } from "shared/ui/truncate";
import { Typography } from "shared/ui/typography";
import { NameContainer } from "./styles";

interface OrderPersonProps {
    person: Person
}

export const OrderPerson: FC<OrderPersonProps> = ({ person }) => {
    return (
        <Flex $direction="column" $cursor="pointer">
            <Truncate>
                <NameContainer>
                    <Typography truncate={true}>
                        {person.name}
                    </Typography>
                    <Typography truncate={true}>
                        {person.phone}
                    </Typography>
                </NameContainer>
            </Truncate>
        </Flex>
    );
}