import { Hallmap, PlacesList,} from "entities/hallmap";
import { useState } from "react";
import { Game } from "shared/lib/core";
import { HallmapWrapper } from "./styles";

export const HallmapTables = () => {
    const [hallmap, setHallmap] = useState<Game | undefined>();

    const selectTablesByPlace = (place: number) => {
        if (hallmap) {
            hallmap.focusOnTablesByPlace(place);
        }
    }

    return (
        <HallmapWrapper>
            <Hallmap setHallmap={setHallmap} />
            <PlacesList selectPlace={selectTablesByPlace} />
        </HallmapWrapper>
    );
}