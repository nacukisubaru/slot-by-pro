import { FC, useEffect, useState } from "react"
import { Game, Table } from "shared/lib/core";
import { getHallmapResources, selecResourcesFree } from "entities/hallmap";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectHallmapTables, selectResourcesState, selectTable } from "entities/hallmap";
import { HallmapContainer } from "./styles";
import { Stage } from "konva/lib/Stage";
import { ResourcesFree, ResourcesState, TMode } from "../model/types";
import { isResourceState } from "../lib/isResourceState";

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
    const resourcesFree = useAppSelector(selecResourcesFree);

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

            if (mode === 'select') {
                game.resources.map(resource => {
                    resource.setStatus('busy');
                });
            }

            setHallmap(game);
            setGame(game);
        }

    }, [tables, stage, mode, isInitHallmap, setHallmap, dispatch]);

    const updateTableStatus = (
        game: Game,
        resources: (ResourcesState | ResourcesFree)[],
        status?: string,
    ) => {
        resources.forEach((resource) => {
            const table = game.resourcesMapByName.get(resource.name);
            if (table) {
                if (isResourceState(resource)) {
                    if (resource.booked !== undefined) {
                        table.setBooked?.(resource.booked);
                    }
                    table.setActive(resource.is_active);
                    table.setStatus(resource.state);
                } else if (status) {
                    table.setStatus(status);
                }
            }
        });
    };

    useEffect(() => {
        if (game) {
            updateTableStatus(game, resourcesState);
        }
    }, [resourcesState, game]);

    useEffect(() => {
        if (mode === 'select' && resourcesFree && game) {
            game.resources.forEach((resource) => {
                resource.setStatus('busy');
            });

            updateTableStatus(game, resourcesFree, 'free');
        }
    }, [resourcesFree, game, mode]);


    return (
        <HallmapContainer id={id} />
    );
}