'use client'

import apiService from "@/app/services/apiService";
import { useEffect, useState } from "react";
import PropertyListItem from "./PropertyListItem";
import useSearchModal from "@/app/hook/useSearchModal";
import { format } from "date-fns";

export type PropertyType = {
    id: string;
    title: string;
    price_per_night: number;
    image_url: string;
    is_favorite: boolean;
}

interface PropertyListProps {
    landlord_id?: string | null
    favorites?: boolean | null
}

const PropertyList: React.FC<PropertyListProps> = ({ landlord_id, favorites }) => {

    const searchModal = useSearchModal();
    const country = searchModal.query.country;
    const numGuests = searchModal.query.guests;
    const numBedrooms = searchModal.query.bedrooms;
    const numBathrooms = searchModal.query.bathrooms;
    const checkinDate = searchModal.query.checkIn;
    const checkoutDate = searchModal.query.checkOut;
    const category = searchModal.query.category;


    const [properties, setProperties] = useState<PropertyType[]>([]);

    const revisiteFavorite = (id: string, is_favorite: boolean) => {
        const tmpProperties = properties.map((property: PropertyType) => {
            if(property.id == id){
                property.is_favorite = is_favorite;

                if(is_favorite){
                    console.log("Added to List of favorite property")
                }
                else{
                    console.log("removed from list")
                }
            }

            return property;
        });
        setProperties(tmpProperties);
    };

    const getProperties = async () => {
        let url = "/api/properties/";

        if(landlord_id) url += `?landlord_id=${landlord_id}`
        else if(favorites) url += `?is_favorites=true`
        else {
            let urlQuery = '';

            if(country) urlQuery += '&country=' + country;
            if(numGuests) urlQuery += '&numGuests=' + numGuests;
            if(numBathrooms) urlQuery += '&numBathrooms=' + numBathrooms;
            if(numBedrooms) urlQuery += '&numBedrooms=' + numBedrooms;
            if(category) urlQuery += '&category=' + category;
            if(checkinDate) urlQuery += '&checkIn=' + format(checkinDate, 'yyyy-MM-dd');
            if(checkoutDate) urlQuery += '&checkOut=' + format(checkoutDate, 'yyyy-MM-dd');

            if(urlQuery.length){
                urlQuery = '?' + urlQuery.substring(1);
                url += urlQuery;
            }
        }
        
        const tmpProperties = await apiService.get(url);
        setProperties(tmpProperties.data.map((property: PropertyType) => {
            if(tmpProperties.favorites.includes(property.id)){
                property.is_favorite = true
            }
            else{
                property.is_favorite = false
            }
            return property;
        }));
    }

    useEffect(() => {
        getProperties();
    }, [category, searchModal.query]);

    return (
        <>
        {
            properties.map((property) => {
                return (
                    <PropertyListItem key={property.id} property={property} markFavoriteItem={(is_favorite: any) => revisiteFavorite(property.id, is_favorite)} />
                )
            })
        }
        </>
    );
};

export default PropertyList;