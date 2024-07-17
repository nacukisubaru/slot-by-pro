import { Hallmap, PlacesList } from "entities/hallmap";
import { useCallback, useEffect, useState } from "react";
import { Game } from "shared/lib/core";
import { HallmapWrapper } from "./styles";

export const HallmapTables = () => {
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
        <HallmapWrapper id="hallmap-container">
            <PlacesList selectPlace={selectTablesByPlace} />
            <Hallmap setHallmap={setHallmap} />
        </HallmapWrapper>
    );
}