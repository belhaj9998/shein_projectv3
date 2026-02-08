import { configureStore } from "@reduxjs/toolkit";
import shipmentReducer from "./slices/shipmentSlice";
import globalReducer from "./slices/globalSlice";



export const store = configureStore({
    reducer: {
        global: globalReducer,
        shipments: shipmentReducer,
        
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


