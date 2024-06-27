import { useEffect, useState } from "react"
import { Game } from "shared/lib/core";
import * as Konva from 'konva';
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapTables } from "entities/hallmap";

export const HallMap = () => {

    const dispatch = useAppDispatch();
    const tables = useAppSelector(selectHallmapTables);
    const [stage, setStage] = useState(null);
    const [isInitHallmap, setHallmapInit] = useState(false);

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
            game.focusOnTablesByPlace(3);
        }

    }, [tables, stage]);

    return (<div id="hallmap"></div>);
}