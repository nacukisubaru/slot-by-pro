
import { FC, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { Place } from "../model/types";
import { getPlaces } from "entities/hallmap/model/hallmapThunk";
import { selectPlaces } from "../model/selectors";
import { Container } from "./styles";

interface PlacesListProps {
    selectPlace: (placeId: number) => void
}

export const PlacesList: FC<PlacesListProps> = ({ selectPlace }) => {
    const places = useAppSelector(selectPlaces);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(getPlaces())
    }, [])

    return (
        <Container>
            {places.map((place: Place) => {
                return <button onClick={() => { selectPlace(place.id) }}>{place.name}</button>
            })}
        </Container>
    );
}