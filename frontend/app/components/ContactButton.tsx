'use client'

import { useRouter } from "next/navigation";
import useLoginModal from "../hook/useLoginModal";
import apiService from "../services/apiService";

interface ContactButtonProps {
    userId: string | null;
    landlordId: string;
}

const ContactButton: React.FC<ContactButtonProps> = ({ userId, landlordId }) => {

    const loginModal = useLoginModal();
    const router = useRouter();

    const startConversation = async () => {
        if(userId){
            const conversation = await apiService.get(`/api/chat/start/${landlordId}/`);

            if(conversation.success && conversation.conversation_id){
                router.push(`/inbox/${conversation.conversation_id}`)
            }
        }
        else{
            loginModal.open();
        }
    }

    return (
        <div className="mt-6 py-4 px-6 bg-homifi text-white rounded-xl cursor-pointer hover:bg-homifi-dark transition" onClick={startConversation}>
            Contact
        </div>
    );
};

export default ContactButton;