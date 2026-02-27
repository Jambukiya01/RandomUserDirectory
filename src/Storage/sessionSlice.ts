import { createSlice, PayloadAction } from '@reduxjs/toolkit';


type SessionState = {
    [key: string]: any;
};

const initialState: SessionState = {};

const sessionSlice = createSlice({
    name: "session",
    initialState,
    reducers: {
        setSession: (state, action: PayloadAction<SessionState>) => {
            Object.assign(state, action.payload);
        },

        removeFromSession: (state, action: PayloadAction<string>) => {
            delete state[action.payload];
        },

        clearSession: () => initialState,
    },
});

export const {
    setSession,
    removeFromSession,
    clearSession,
} = sessionSlice.actions;

export default sessionSlice.reducer;