import { FC, useEffect, useState } from "react"
import { Game, Table } from "shared/lib/core";
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapTables, selectResourcesState, selectTable } from "entities/hallmap";
import { HallmapContainer } from "./styles";
import { Stage } from "konva/lib/Stage";
import { TMode } from "../model/types";

interface HallmapProps {
    setHallmap: (game: Game) => void
    id?: string,
    containerId?: string,
    mode?: TMode
}

export const Hallmap: FC<HallmapProps> = ({ 
    setHallmap, 
    id = "hallmap",
    containerId = "hallmap-container",
    mode = "static" 
}) => {

    const dispatch = useAppDispatch();
    const tables = useAppSelector(selectHallmapTables);
    const resourcesState = useAppSelector(selectResourcesState);
    const [stage, setStage] = useState<Stage | null>(null);
    const [isInitHallmap, setHallmapInit] = useState(false);
    const [game, setGame] = useState<Game | undefined>();
    const [mapInit, setMapInit] = useState(false);

    useEffect(() => {
        if (mapInit) {
            const hallmapContainer = document.getElementById(containerId);
            const stage = new Stage({
                container: id,
                width: hallmapContainer ? hallmapContainer.offsetWidth : window.innerWidth,
                height: window.innerHeight,
                draggable: true,
            });

            const updateLayout = () => {
                let width = window.innerWidth;
                if (hallmapContainer) {
                    width = hallmapContainer.offsetWidth;
                }

                stage.width(width);
                stage.height(window.innerHeight);
                stage.batchDraw();
            }

            window.addEventListener('orientationchange', () => {
                setTimeout(updateLayout, 150);
            });

            window.addEventListener('resize', updateLayout);

            dispatch(getHallmapResources());
            setStage(stage);

            return () => {
                stage.destroy();
                window.removeEventListener('resize', updateLayout);
                window.removeEventListener('orientationchange', updateLayout);
            }
        }

        setMapInit(true);
    }, [mapInit, id, containerId, dispatch]);

    useEffect(() => {
        if (tables.length && stage && !isInitHallmap) {
            setHallmapInit(true);
            const game = new Game({ stage, tables });
            game.setMode(mode);
            game.onSelectTable = (table: Table) => {
                dispatch(selectTable({ table }));
            }

            setHallmap(game);
            setGame(game);
        }

    }, [tables, stage, mode, isInitHallmap, setHallmap, dispatch]);

    useEffect(() => {
        if (game) {
            resourcesState.map((currentState) => {
                const table: Table = game.resourcesMapByName.get(currentState.name);
                if (table) {
                    if (currentState.booked) {
                        table.setBooked(currentState.booked);
                    }
                    table.setActive(currentState.is_active);
                    table.setStatus(currentState.state);
                }
            });
        }
    }, [resourcesState, game]);

    return (
        <HallmapContainer id={id} />
    );
}