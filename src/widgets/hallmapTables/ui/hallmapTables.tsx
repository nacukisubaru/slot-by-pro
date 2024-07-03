import { Hallmap, PlacesList } from "entities/hallmap";
import { useEffect, useState } from "react";
import { Game } from "shared/lib/core";
import { HallmapWrapper } from "./styles";

export const HallmapTables = () => {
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
        <HallmapWrapper>
            <Hallmap setHallmap={setHallmap} />
            {/* <PlacesList selectPlace={selectTablesByPlace} /> */}
        </HallmapWrapper>
    );
}