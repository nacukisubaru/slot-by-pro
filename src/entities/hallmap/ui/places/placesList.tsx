import { selectHallmapLoader, selectHallmapPlaces, selectHallmapTables } from "entities/hallmap";
import { getPlaces } from "entities/hallmap/model/hallmapThunk";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";

export const PlacesList = ({selectPlace}) => {
    const places = useAppSelector(selectHallmapPlaces);
    const loader = useAppSelector(selectHallmapLoader);
    const dispatch = useAppDispatch();
    
    useEffect(()=>{
       dispatch(getPlaces())
    },[])

    return (
        <>
            { places.map((place: { "": any; }) => {
               return <button onClick={() => {selectPlace(place.id)}}>{place.name}</button>
            })}
        </>
    );
}