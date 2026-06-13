"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BounceLoader } from "react-spinners";
import axios from "@/lib/axios";

const LOGIN_ROUTE = "/login";

function clearUserSession() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
}

export default function ProtectUserRoute({ children }) {
    const router = useRouter();
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const redirectToLogin = () => {
            clearUserSession();
            router.replace(LOGIN_ROUTE);
        };

        const verifyUserToken = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                redirectToLogin();
                return;
            }

            try {
                const response = await axios.get("/protect", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response?.data?.success) {
                    redirectToLogin();
                    return;
                }

                if (isMounted) {
                    setIsCheckingAuth(false);
                }
            } catch {
                redirectToLogin();
            }
        };

        verifyUserToken();

        return () => {
            isMounted = false;
        };
    }, [router]);

    if (isCheckingAuth) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <BounceLoader color="#F05A28" size={80} />
            </div>
        );
    }

    return <>{children}</>;
}