import { selectHallmapSelectedTables } from "entities/hallmap";
import { useAppSelector } from "shared/lib/store"
import { TagCard } from "shared/ui/cards/tagCard";
import { Container, Content } from "./styles";
import { Flex } from "shared/ui/flex";
import { LabelText } from "shared/ui/label";
import { Table } from "shared/lib/core";

export const ResourcesPanel = () => {
    const selectedResources = useAppSelector(selectHallmapSelectedTables);
    
    const deleteResource = (table: Table) => {
        table.deselect();
    }

    return (
        <Container>
            <Content>
                <LabelText>Выбранные столы</LabelText>
                <Flex $wrap="wrap" $gap="5px">
                    {selectedResources.map(resource => {
                        return <TagCard name={resource.options.name} onClick={() => {deleteResource(resource)}} />;
                    })}
                </Flex>
            </Content>
        </Container>
    );
}