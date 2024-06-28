import { FC, useEffect, useState } from "react"
import { Game, Table } from "shared/lib/core";
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapLoader, selectHallmapTables, selectResourcesState, selectTable } from "entities/hallmap";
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
    const resourcesState = useAppSelector(selectResourcesState);
    const [game, setGame] = useState<Game | undefined>();
    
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
            setHallmapInit(true);
            const game = new Game({ stage, tables });
            game.onSelectTable = (table: Table) => {
                dispatch(selectTable({table}));
            }
            setHallmap(game);
            setGame(game);
        }

    }, [tables, stage]);

    useEffect(() => {
        if (game) {
            resourcesState.map(currentState => {
                const table: Table = game.resourcesMapByName.get(currentState.name);
                table.setBooked(currentState.booked);
                table.setActive(currentState.is_active);
                table.setStatus(currentState.state);
            });
        }
    }, [resourcesState, game]);

    return (
        <div id="hallmap"></div>
    );
}