import { FC, useEffect, useState } from "react"
import { Game, Table } from "shared/lib/core";
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapTables, selectResourcesState, selectTable } from "entities/hallmap";
import { HallmapContainer } from "./styles";
import { Stage } from "konva/lib/Stage";

interface HallmapProps {
    setHallmap: (game: Game) => void
}

export const Hallmap: FC<HallmapProps> = ({ setHallmap }) => {

    const dispatch = useAppDispatch();
    const tables = useAppSelector(selectHallmapTables);
    const [stage, setStage] = useState<Stage | null>(null);
    const [isInitHallmap, setHallmapInit] = useState(false);
    const resourcesState = useAppSelector(selectResourcesState);
    const [game, setGame] = useState<Game | undefined>();
    const [mapInit, setMapInit] = useState(false);

    useEffect(() => {
        if (mapInit) {
            const hallmapContainer = document.getElementById("hallmap-container");
            const stage = new Stage({
                container: 'hallmap',
                width: hallmapContainer ? hallmapContainer.offsetWidth : window.innerWidth,
                height: window.innerHeight - 150,
                draggable: true,
            });

            const updateLayout = () => {
                let width = window.innerWidth;
                if (hallmapContainer) {
                    width = hallmapContainer.offsetWidth;
                }

                stage.width(width);
                stage.height(window.innerHeight - 150);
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
    }, [mapInit, dispatch]);


    useEffect(() => {
        if (tables.length && stage && !isInitHallmap) {
            setHallmapInit(true);
            const game = new Game({ stage, tables });
            game.onSelectTable = (table: Table) => {
                dispatch(selectTable({ table }));
            }

            setHallmap(game);
            setGame(game);
        }

    }, [tables, stage, isInitHallmap, setHallmap, dispatch]);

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
        <HallmapContainer id="hallmap" />
    );
}