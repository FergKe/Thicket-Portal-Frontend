import { create } from 'zustand';
import { type ProfileStore, type Profile } from '../Types/types';

const useProfileStore = create<ProfileStore>((set) => ({
    profile: null,
    setProfile: (profile: Profile | null) => set({ profile }),
    fetchManagerProfile: async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                set({ profile: null });
                return;
            }

            const response = await fetch("http://localhost:3002/api/user/me/", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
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
        localStorage.removeItem("token");
        set({ profile: null });
    }
}));

export default useProfileStore;
