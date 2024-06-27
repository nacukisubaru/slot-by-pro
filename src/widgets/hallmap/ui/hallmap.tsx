import { useEffect } from "react"
import { Game } from "shared/lib/core";
import * as Konva from 'konva';
import { useDispatch } from "react-redux";
import { getHallmapResources } from "entities/hallmap/model/hallmapThunk";

export const HallMap = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        const stage = new Konva.Stage({
            container: 'hallmap',
            width: window.innerWidth - 20,
            height: window.innerHeight,
            draggable: true,
        });
        
        const onReady = () => {
            console.log('table map ready!');
        }
        dispatch(getHallmapResources());
        new Game(onReady, stage);
        return () => stage.destroy();
    }, []);

    return (<div id="hallmap"></div>);
}