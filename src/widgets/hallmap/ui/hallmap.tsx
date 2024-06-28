import { useEffect, useState } from "react"
import { Game } from "shared/lib/core";
import * as Konva from 'konva';
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { PlacesList, selectHallmapLoader, selectHallmapTables } from "entities/hallmap";

export const HallMap = () => {

    const dispatch = useAppDispatch();
    const tables = useAppSelector(selectHallmapTables);
    const [stage, setStage] = useState(null);
    const [isInitHallmap, setHallmapInit] = useState(false);
    const [gameState, setGame] = useState();
    const loader = useAppSelector(selectHallmapLoader);

    useEffect(() => {
        const stage = new Konva.Stage({
            container: 'hallmap',
            width: window.innerWidth - 20,
            height: window.innerHeight,
            draggable: true,
        });

        dispatch(getHallmapResources());
        setStage(stage);
        return () => stage.destroy();
    }, []);


    useEffect(() => {
        if (tables.length && stage && !isInitHallmap) {
            console.log({ tables })
            const onReady = () => {
                console.log('table map ready!');
            }

            setHallmapInit(true);
            const game = new Game({ onReady, stage, tables });
            setGame(game);
            //game.focusOnTablesByPlace(3);
        }

    }, [tables, stage]);

    useEffect(() => {
        console.log({tables})
    }, [tables])

    const selectTablesByPlace = (place: number) => {
        gameState.focusOnTablesByPlace(place);
    }

    return (
        <>
            { tables && tables.map((table: { "": any; }) => {
                <button>{table.resourceType.id}</button>
            })} 
            <PlacesList selectPlace={selectTablesByPlace} />
             <div id="hallmap"></div>
        </>
    );
}