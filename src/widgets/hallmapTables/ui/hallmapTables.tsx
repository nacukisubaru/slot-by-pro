import { Hallmap, PlacesList } from "entities/hallmap";
import { FC, useEffect, useState } from "react";
import { Game } from "shared/lib/core";
import { HallmapWrapper } from "./styles";
import { TMode } from "entities/hallmap";

interface HallmapTablesProps {
    hallmapId?: string
    hallmapContainerId?: string
    mode?: TMode
}

export const HallmapTables: FC<HallmapTablesProps> = ({
    hallmapId = 'hallmap',
    hallmapContainerId = 'hallmap-container',
    mode = "static"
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
            <Hallmap setHallmap={setHallmap} id={hallmapId} containerId={hallmapContainerId} mode={mode} />
        </HallmapWrapper>
    );
}