import { FC, useEffect, useState } from "react"
import { Game, Table } from "shared/lib/core";
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapLoader, selectHallmapTables, selectResourcesState, selectTable } from "entities/hallmap";
import * as Konva from 'konva';
import { getStageFreeSpaceByMedia } from "../lib/utils";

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
        const width = getStageFreeSpaceByMedia();
        const stage = new Konva.Stage({
            container: 'hallmap',
            width: window.innerWidth - width,
            height: window.innerHeight - 150,
            draggable: true,
        });

        const updateStageSize = () => {
			stage.width(window.innerWidth - width);
			stage.height(window.innerHeight);
			stage.layer.batchDraw();
		}

        window.addEventListener('resize', updateStageSize);
        
        dispatch(getHallmapResources());
        setStage(stage);
        return () => {
            stage.destroy();
            window.removeEventListener('resize', updateStageSize);
        }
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