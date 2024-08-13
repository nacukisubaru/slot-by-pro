import { Person } from "entities/person";
import { FC } from "react";
import { Flex } from "shared/ui/flex";

interface OrderPersonProps {
    person: Person
}

export const OrderPerson: FC<OrderPersonProps> = ({ person }) => {
    return (
        <Flex $direction="column">
            <div>
                {person.name}
            </div>
            <div>
                {person.phone}
            </div>
        </Flex>
    );
}