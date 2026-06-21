'use client'

import Modal from "./Modal";
import useSignupModal from "@/app/hook/useSignupModal";
import CustomButton from "../forms/CustomButton";
import { useRouter } from 'next/navigation';
import { useState } from "react";
import apiService from "@/app/services/apiService";
import { handleLogin } from "@/app/lib/actions";

const SignupModal = () => {

    const signupModal = useSignupModal()

    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");
    const [errors, setErrors] = useState<string[]>([]);

    const submitSignup = async () => {
        const formData = {
            email: email,
            password1: password1,
            password2: password2
        }

        const response = await apiService.postWithoutToken("/api/auth/register/", JSON.stringify(formData));

        if(response.access){
            handleLogin(response.user.pk, response.access, response.refresh);
            signupModal.close();
            setEmail("");
            setPassword1("");
            setPassword2("");
            router.push("/");
        }
        else {
            const tmpErrors: string[] = Object.values(response).map((error: any) => {
                return error;
            })
            setErrors(tmpErrors);
        }

    }

    const content = (
        <>
            <h2 className="mb-6 text-2xl">Welcome to Homifi, Please signup to start with us!</h2>

            <form action={submitSignup} className="space-y-4">
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" type="email" className="w-full h-[54px] px-4 border border-gray-100 rounded-xl" />

                <input value={password1} onChange={(e) => setPassword1(e.target.value)} placeholder="Your password" type="password" className="w-full h-[54px] px-4 border border-gray-100 rounded-xl" />

                <input value={password2} onChange={(e) => setPassword2(e.target.value)} placeholder="Re-enter password" type="password" className="w-full h-[54px] px-4 border border-gray-100 rounded-xl" />

                {
                    errors.map((error, index) => 
                        <div key={`error_${index}`} className="p-2 bg-homifi text-white rounded-xl opacity-80">{error}</div>
                    )
                }

                

                <CustomButton label="Submit" onClick={submitSignup} />
            </form>
        </>
    );

    return (
        <Modal 
            isOpen={signupModal.isOpen}
            close={signupModal.close}
            label="Signup"
            content={content}
        />
    );
};

export default SignupModal;