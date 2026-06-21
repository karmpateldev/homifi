'use client'

import useAddPropertyModal from "@/app/hook/useAddPropertyModal";
import useLoginModal from "@/app/hook/useLoginModal";

interface AddPropertyButtonProps {
    userId?: string | null;
}

const AddPropertyButton: React.FC<AddPropertyButtonProps> = ({ userId }) => {

    const addPropertyModal = useAddPropertyModal();
    const loginModal = useLoginModal();

    const homifiYourHome = () => {
        if(userId){
            addPropertyModal.open();
        }
        else{
            loginModal.open();
        }
        
    }
    return (
        <div className="p-2 lg:p-4 text-sm font-semibold rounded-full hover:bg-gray-200 cursor-pointer" onClick={homifiYourHome}>
            Homi-Fi Your Home
        </div>
    );
};

export default AddPropertyButton;