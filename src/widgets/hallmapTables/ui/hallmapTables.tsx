import { Hallmap, PlacesList } from "entities/hallmap";
import { FC, useEffect, useState } from "react";
import { Game } from "shared/lib/core";
import { HallmapWrapper } from "./styles";

interface HallmapTablesProps {
    hallmapId?: string
    hallmapContainerId?: string
}

export const HallmapTables: FC<HallmapTablesProps> = ({
    hallmapId = 'hallmap',
    hallmapContainerId = 'hallmap-container'
}) => {
    const [hallmap, setHallmap] = useState<Game | undefined>();
    const selectTablesByPlace = (place: number) => {
        if (hallmap) {
            hallmap.focusOnTablesByPlace(place);
        }
    }

    useEffect(() => {
        if (hallmap) {
            selectTablesByPlace(1);
        }
    }, [hallmap])

    return (
        <HallmapWrapper id={hallmapContainerId}>
            <PlacesList selectPlace={selectTablesByPlace} />
            <Hallmap setHallmap={setHallmap} id={hallmapId} />
        </HallmapWrapper>
    );
}