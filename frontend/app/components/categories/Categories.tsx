"use client"

import Image from "next/image";
import CategoryCard from "./CategoryCard";
import useSearchModal, { SearchQuery } from "@/app/hook/useSearchModal";
import { useState } from "react";

const categories = [
    {
        "name": "Beachfront",
        "file": "Beachfront.jpg"
    },
    {
        "name": "Farms",
        "file": "Farms.jpg"
    },
    {
        "name": "Amazing-Icons",
        "file": "Amazing-Icons.jpg"
    },
    {
        "name": "Icons",
        "file": "Icons.webp"
    },
];

const Categories = () => {

    const searchModal = useSearchModal();
    const [dataCategory, setDataCategory] = useState("");

    const _setCategory = (_category: string) => {
        setDataCategory(_category);
        const query: SearchQuery = {
            country: searchModal.query.country,
            checkIn: searchModal.query.checkIn,
            checkOut: searchModal.query.checkOut,
            guests: searchModal.query.guests,
            bedrooms: searchModal.query.bedrooms,
            bathrooms: searchModal.query.bathrooms,
            category: _category
        }
        searchModal.setQuery(query);     
    }

    return (
        <div className="pt-3 cursor-pointer pb-6 flex items-center space-x-12">

        {
            categories.map((category) => <CategoryCard key={category.name} category={category} setCategory={_setCategory} dataCategory={dataCategory} />)
        }

            
        </div>
    );
};

export default Categories;