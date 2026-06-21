'use client'

import Modal from "./Modal";
import useSearchModal, { SearchQuery } from "@/app/hook/useSearchModal";
import SelectCountry, { SelectCountryValue } from "../forms/SelectCountry";
import { Range } from "react-date-range";
import DatePicker from "../forms/Calendar";
import { useState } from "react";
import CustomButton from "../forms/CustomButton";
import { useRouter } from "next/navigation";

const initialDateRange = {
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection'
}

const SearchModal = () => {
    let content = (<></>);

    const router = useRouter();

    const searchModal = useSearchModal();
    const [country, setCountry] = useState<SelectCountryValue>();
    const [dateRange, setDateRange] = useState<Range>(initialDateRange);

    const [numGuests, setNumGuests] = useState<string>('1');
    const [numBedrooms, setNumBedrooms] = useState<string>('1');
    const [numBathrooms, setNumBathrooms] = useState<string>('1');

    const _setDateRange = (selection: Range) => {
        if (searchModal.step === 'checkin'){
            searchModal.open('checkout');
        }
        else if (searchModal.step === 'checkout') {
            searchModal.open('details');
        }

        setDateRange(selection);
    }


    const closeAndSearch = () => {
        const newSearchQuery: SearchQuery = {
            country: country?.label,
            checkIn: dateRange?.startDate,
            checkOut: dateRange?.endDate,
            guests: parseInt(numGuests),
            bedrooms: parseInt(numBedrooms),
            bathrooms: parseInt(numBathrooms),
            category: ''
        }
        searchModal.setQuery(newSearchQuery)
        searchModal.close();
        router.push("/");
        
    }

    const contentLocation = (
        <>
            <h2 className="mb-6 text-2xl">Where do you want to go?</h2>

            <SelectCountry value={country} onChange={(value) => setCountry(value as SelectCountryValue)} />

            <div className="mt-6 space-y-4">
                <CustomButton
                    label="Check In Date ->"
                    onClick={() => searchModal.open('checkin')}
                />
            </div>
        </>
    );

    const contentCheckIn = (
        <>
            <h2 className="mb-6 text-2xl">When do you want to check in?</h2>

            <DatePicker value={dateRange} onChange={(value) => _setDateRange(value.selection)} />

            <div className="mt-6 space-y-4">
                <CustomButton
                    label="<- Location"
                    onClick={() => searchModal.open('location')}
                />

                <CustomButton
                    label="Check Out Date ->"
                    onClick={() => searchModal.open('checkout')}
                />
            </div>
        </>
    );

    const contentCheckOut = (
        <>
            <h2 className="mb-6 text-2xl">When do you want to check out?</h2>

            <DatePicker value={dateRange} onChange={(value) => _setDateRange(value.selection)} />

            <div className="mt-6 space-y-4">
                <CustomButton
                    label="<- Check In Date"
                    onClick={() => searchModal.open('checkin')}
                />

                <CustomButton
                    label="Details ->"
                    onClick={() => searchModal.open('details')}
                />
            </div>
        </>
    );

    const contentDetails = (
        <>
            <h2 className="mb-6 text-2xl">Details</h2>

            <div className="space-y-4">
                <div className="space-y-4">
                    <label>Number of Guests:</label>
                    <input type="number" min="1" value={numGuests} onChange={(e) => setNumGuests(e.target.value)} className="w-full h-14 px-4 border border-gray-300 rounded-xl"/>
                </div>

                <div className="space-y-4">
                    <label>Number of Bedrooms:</label>
                    <input type="number" min="1" value={numBedrooms} onChange={(e) => setNumBedrooms(e.target.value)} className="w-full h-14 px-4 border border-gray-300 rounded-xl"/>
                </div>

                <div className="space-y-4">
                    <label>Number of Guests:</label>
                    <input type="number" min="1" value={numBathrooms} onChange={(e) => setNumBathrooms(e.target.value)} className="w-full h-14 px-4 border border-gray-300 rounded-xl"/>
                </div>
            </div>


            <div className="mt-6 space-y-4">
                <CustomButton
                    label="<- Check Out Date"
                    onClick={() => searchModal.open('checkout')}
                />

                <CustomButton
                    label="Submit"
                    onClick={closeAndSearch}
                />
            </div>
        </>
    )

    if(searchModal.step == 'location') {
        content = contentLocation
    }
    else if(searchModal.step == 'checkin') {
        content = contentCheckIn
    }
    else if(searchModal.step == 'checkout') {
        content = contentCheckOut
    }
    else if(searchModal.step == 'details') {
        content = contentDetails
    }

    return (
        <Modal
            label="Seach"
            content={content}
            close={searchModal.close}
            isOpen={searchModal.isOpen}
        />
    );
};

export default SearchModal;