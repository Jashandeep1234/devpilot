"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"
import { queryKeys } from "@/lib/query-keys"

export const Auth_cookie = "devpilot_auth";

export function setAuthCookie(authed: boolean) {
    if (typeof document === "undefined") return;
    
    if (authed) {
         document.cookie = `${Auth_cookie}=true; path=/; max-age=31536000; SameSite=Lax; Secure`;
    }
    else {
        document.cookie = `${Auth_cookie}=; path=/; max-age=0; SameSite=Lax; Secure`;
    }
}

export function useCurrentUser() {
    return useQuery({
        queryKey: queryKeys.auth.me(), 
        queryFn: async () => {
            try {
                const userData = await api.me();
                setAuthCookie(true);
                return userData;
            }
            catch (error) {
                setAuthCookie(false);
                throw error;
            }
        },
        retry: false
    })
}

export function useLogout() {
    const queryClient = useQueryClient();
    const router = useRouter();
    return useMutation({
        mutationFn: api.logOut,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.auth.me() });
            setAuthCookie(false);
            router.replace("/");
            router.refresh();
        },
        onError: (error) => {
            console.error("logout error", error);
        }
    })
}