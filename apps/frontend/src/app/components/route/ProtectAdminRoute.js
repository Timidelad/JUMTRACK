"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BounceLoader } from "react-spinners";
import axios from "@/lib/axios";

const LOGIN_ROUTE = "/";

function clearAdminSession() {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminId");
    localStorage.removeItem("adminUsername");
    localStorage.removeItem("adminEmail");
}

export default function ProtectAdminRoute({ children }) {
    const router = useRouter();
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const redirectToLogin = () => {
            clearAdminSession();
            router.replace(LOGIN_ROUTE);
        };

        const verifyAdminToken = async () => {
            const token = localStorage.getItem("adminToken");
            const email = localStorage.getItem("adminEmail");

            if (!token) {
                redirectToLogin();
                return;
            }

            try {
                const response = await axios.get("/protect-admin", {
                    params: { email: email },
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

        verifyAdminToken();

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