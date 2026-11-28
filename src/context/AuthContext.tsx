import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabaseClient";

type AuthContextType = {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<{ error: string | null }>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider( { 
    children 
}: { 
    children: ReactNode 
}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (mounted) {
                setUser(session?.user ?? null);
                setLoading(false);
            }
        });

        supabase.auth.getSession().then(({ data, error}) => {
            if(!mounted) return;

            if (error){
                console.error("Could not retrive session", error.message);
            }

            setUser(data.session?.user ?? null);
            setLoading(false);
            });

            return () => {
                mounted = false;
                subscription.unsubscribe();
            };
        }, []);
    

    const login = async (
        email: string, 
        password: string
    ): Promise<{ error: string | null }> => {
        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
        });

        return {
            error: error?.message ?? null,
        };
    };

    const logout = async() => {
        const { error } = await supabase.auth.signOut();

        if(error) {
            throw error;
        }
    };


    return (
        <AuthContext.Provider value={{ 
            user, 
            loading,
            login,
            logout,
        }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}