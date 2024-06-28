import { FC, useEffect, useState } from "react"
import { Game } from "shared/lib/core";
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapLoader, selectHallmapTables } from "entities/hallmap";
import * as Konva from 'konva';

interface HallmapProps {
    setHallmap: (game: Game) => void
}

export const Hallmap: FC<HallmapProps> = ({setHallmap}) => {

    const dispatch = useAppDispatch();
    const tables = useAppSelector(selectHallmapTables);
    const [stage, setStage] = useState(null);
    const [isInitHallmap, setHallmapInit] = useState(false);
    const loader = useAppSelector(selectHallmapLoader);

    useEffect(() => {
        const stage = new Konva.Stage({
            container: 'hallmap',
            width: window.innerWidth - 20,
            height: window.innerHeight - 150,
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
            setHallmap(game);
        }

    }, [tables, stage]);

    return (
        <div id="hallmap"></div>
    );
}