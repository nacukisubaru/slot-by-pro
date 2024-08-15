
import { FC, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { Place } from "../model/types";
import { Container } from "./styles";
import { PlacesItem } from "./placesItem";
import { getPlaces } from "../model/placesThunk";
import { selectPlaces } from "../model/selectors";

interface PlacesListProps {
    selectPlace: (placeId: number) => void,
    sendRequestToGetPlaces?: boolean
}

export const PlacesList: FC<PlacesListProps> = ({ selectPlace, sendRequestToGetPlaces = true }) => {
    const places = useAppSelector(selectPlaces);
    const dispatch = useAppDispatch();
    const [selectedItem, setSelectedItem] = useState<number>(1);
    const [isPlacesInit, setPlacesInit] = useState(false);

    useEffect(() => {
        if (isPlacesInit && sendRequestToGetPlaces) {
            dispatch(getPlaces());
        }
        
        setPlacesInit(true)
    }, [isPlacesInit, sendRequestToGetPlaces, dispatch])

    const selectPlaceHandler = (placeId: number) => {
        setSelectedItem(placeId);
        selectPlace(placeId);
    }

    return (
        <Container>
            {places.map((place: Place) => {
                return <PlacesItem
                    key={place.id}
                    selectPlace={selectPlaceHandler} 
                    placeId={place.id} 
                    name={place.name}
                    isSelected={place.id === selectedItem}
                />
            })}
        </Container>
    );
}