'use server'

import { cookies } from "next/headers"
import { jwtDecode } from "jwt-decode";

export async function handleRefresh() {
    const refreshToken = await getRefreshToken();
    
    if (!refreshToken) {
        return
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_HOST}/api/auth/token/refresh/`, {
        method: "POST",
        body: JSON.stringify({ refresh: refreshToken }),
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        }
    });
    const data = await response.json();

    if(data.access && refreshToken){
        handleLogin('', data.access, refreshToken);
        return data.access;
    }
}

export async function handleLogin(userId: string, accessToken: string, refreshToken: string){

    if(userId != ''){
        (await cookies()).set('session_userid', userId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/"
        });
    }
    
    (await cookies()).set('session_access_token', accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/"
    });

    (await cookies()).set('session_refresh_token', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/"
    });
};

export async function resetAuthCookies(){
    (await cookies()).set('session_userid', '');
    (await cookies()).set('session_access_token', '');
    (await cookies()).set('session_refresh_token', '');
}

export async function getUserId(){
    const userId = (await cookies()).get('session_userid')?.value
    return userId ? userId : null;
}


    
const isTokenExpired = (token: string) => {
    try {
        const decodedToken = jwtDecode(token);
        const currentTime = Date.now() / 1000;
        return decodedToken.exp < currentTime;
    } catch (error) {
        console.error("Error decoding token:", error);
        return true;
    }
};

export async function getAccessToken() {
    let accessToken = (await cookies()).get('session_access_token')?.value;
    if(!accessToken || isTokenExpired(accessToken)) {
        accessToken = await handleRefresh();
    }
    return accessToken;
}

export async function getRefreshToken() {
    let refreshToken = (await cookies()).get('session_refresh_token')?.value;
    return refreshToken;
}