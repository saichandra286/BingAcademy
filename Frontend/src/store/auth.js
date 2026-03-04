import {create} from 'zustand'
import {mountStoreDevtool} from 'simple-zustand-devtools'

const userAuthStore = create((set, get) => ({
    alluserData: null,
    loading: false,
    user: () => ({
        user_id: get().alluserData?.user_id || null,
        username: get().alluserData?.username || null,
    }),

    setUser: (user) => 
        set({
            alluserData: user,
        }),

    setLoading: (loading) => set ({loading}),

    isLoggedIn: () => get().alluserData !== null,
}));

if (import.meta.env.DEV) {
    mountStoreDevtool("Store", userAuthStore);
}

export {userAuthStore};