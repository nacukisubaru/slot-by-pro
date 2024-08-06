import { Hallmap } from "entities/hallmap";
import { FC, useCallback, useEffect, useState } from "react";
import { Game } from "shared/lib/core";
import { HallmapWrapper } from "./styles";
import { TMode } from "entities/hallmap";
import { PlacesList } from "entities/toolbar/places";

interface HallmapTablesProps {
    hallmapId?: string
    hallmapContainerId?: string
    mode?: TMode,
    height?: number
}

export const HallmapTables: FC<HallmapTablesProps> = ({
    hallmapId = 'hallmap',
    hallmapContainerId = 'hallmap-container',
    mode = "static",
}) => {
    const [hallmap, setHallmap] = useState<Game | undefined>();

    const selectTablesByPlace = useCallback((place: number) => {
        if (hallmap) {
            hallmap.focusOnTablesByPlace(place);
        }
    }, [hallmap]);

    useEffect(() => {
        if (hallmap) {
            selectTablesByPlace(1);
        }
    }, [hallmap, selectTablesByPlace])

    return (
        <HallmapWrapper id={hallmapContainerId}>
            <PlacesList selectPlace={selectTablesByPlace} />
            <Hallmap setHallmap={setHallmap} id={hallmapId} containerId={hallmapContainerId} mode={mode} />
        </HallmapWrapper>
    );
}