import { useEffect } from "react"
import { Game } from "shared/lib/core";
import * as Konva from 'konva';

export const HallMap = () => {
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
        
        new Game(onReady, stage);
        return () => stage.destroy();
    }, []);

    return (<div id="hallmap"></div>);
}