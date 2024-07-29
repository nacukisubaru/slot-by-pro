import { selectHallmapConflictedTables, selectHallmapSelectedTables } from "entities/hallmap";
import { useAppSelector } from "shared/lib/store"
import { TagCard } from "shared/ui/cards/tagCard";
import { Container, Content } from "./styles";
import { Flex } from "shared/ui/flex";
import { LabelText } from "shared/ui/label";
import { Table } from "shared/lib/core";
import { useEffect, useState } from "react";

export const ResourcesPanel = () => {
    const confictedTables = useAppSelector(selectHallmapConflictedTables);
    const selectedResources = useAppSelector(selectHallmapSelectedTables);
    const [resources, setSelectedResources] = useState<Table[]>([]);

    const deleteResource = (table: Table) => {
        table.deselect();
    }

    useEffect(() => {
       setSelectedResources(selectedResources);
    }, [selectedResources, confictedTables]);

    useEffect(() => {
        if (selectedResources) {
            setSelectedResources(selectedResources);
        }
    }, [selectedResources]);

    return (
        <Container>
            <Content>
                <LabelText>Выбранные столы</LabelText>
                <Flex $wrap="wrap" $gap="5px">
                    {resources && resources.length && resources.map(resource => {
                        return <TagCard
                            key={resource.options.name}
                            name={resource.options.name}
                            onClick={() => { deleteResource(resource) }}
                            border={resource.isSelected && !resource.isActive ? 'red' : ''}
                        />;
                    })}
                </Flex>
            </Content>
        </Container>
    );
}