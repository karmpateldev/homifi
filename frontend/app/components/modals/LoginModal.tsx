'use client'

import Modal from "./Modal";
import { useRouter } from "next/navigation";
import useLoginModal from "@/app/hook/useLoginModal";
import CustomButton from "../forms/CustomButton";
import { handleLogin } from "@/app/lib/actions";
import apiService from "@/app/services/apiService";
import { useState } from "react";

const LoginModal = () => {

    const loginModal = useLoginModal()
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errors, setErrors] = useState<string[]>([]);

    const submitLogin = async () => {
        const formData = {
            email: email,
            password: password
        }

        const response = await apiService.postWithoutToken("/api/auth/login/", JSON.stringify(formData));

        if(response.access){
            handleLogin(response.user.pk, response.access, response.refresh);
            loginModal.close();
            setEmail("");
            setPassword("");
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
            <h2 className="mb-6 text-2xl">Welcome to Homifi, Please login to start with us!</h2>

            <form action={submitLogin} className="space-y-4">
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" type="email" className="w-full h-[54px] px-4 border border-gray-100 rounded-xl" />

                <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" type="password" className="w-full h-[54px] px-4 border border-gray-100 rounded-xl" />

                {
                    errors.map((error, index) => 
                        <div key={`error_${index}`} className="p-2 bg-homifi text-white rounded-xl opacity-80">{error}</div>
                    )
                }

                <CustomButton label="Submit" onClick={submitLogin} />
            </form>
        </>
    );

    return (
        <Modal 
            isOpen={loginModal.isOpen}
            close={loginModal.close}
            label="Login"
            content={content}
        />
    );
};

export default LoginModal;