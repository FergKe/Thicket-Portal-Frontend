import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type ProfileStore, type Profile } from '../Types/types';

const useProfileStore = create<ProfileStore>()(
    persist((set) => ({
        profile: null,
        setProfile: (profile: Profile | null) => set({ profile }),
        fetchProfile: async () => {
            try {
                const response = await fetch("http://localhost:3002/api/user/me/", {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include"
                });
                const data = await response.json();
                
                if (response.ok) {
                    set({ profile: data.user });
                } else {
                    set({ profile: null });
                }

            } catch (error) {
                console.error("Error fetching profile:", error);
                set({ profile: null });
            }
        },
        clearProfile: () => {
            set({ profile: null });
        }
    }), {name: 'profile'})
);

export default useProfileStore;

// user signs up
// sign up approved - bankend sends a cookie with jwt token and profile info
// profile info in stored in the local.storage / cookie stored in browser
// on every fresh load, check if 