import {createSlice, PayloadAction , createAsyncThunk} from "@reduxjs/toolkit";
import {Shipment , CreateShipmentDto,UpdateShipmentDto,ShipmentState} from "@/types/types.shipment";
import {shipmentApi} from "@/lib/api/shipmentApi";

const initialState: ShipmentState = {
    shipments: [],
    isLoading: false,
    error: null,
    selectedShipment: null,
};

// Async thunks for CRUD operations
export const fetchAllShipments = createAsyncThunk(
    "shipments/fetchAllShipments",
    async (_, {rejectWithValue}) => {
        try {
            const shipments = await shipmentApi.getAllShipments();
            return shipments;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);


export const fetchShipmentsByPhone = createAsyncThunk(
    "shipments/fetchShipmentsByPhone",
    async (phone: string, {rejectWithValue}) => {
        try {
            const shipments = await shipmentApi.getShipmentsByPhone(phone);
            return shipments;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const createShipment = createAsyncThunk(
    "shipments/createShipment",
    async (data: CreateShipmentDto, {rejectWithValue}) => {
        try {
            const shipment = await shipmentApi.createShipment(data);
            return shipment;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const updateShipment = createAsyncThunk(
    "shipments/updateShipment",
    async ({id, data}: {id: number; data: UpdateShipmentDto}, {rejectWithValue}) => {
        try {
            const shipment = await shipmentApi.updateShipment(id, data);
            return shipment;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteShipment = createAsyncThunk(
    "shipments/deleteShipment",
    async (id: number, {rejectWithValue}) => {
        try {
            await shipmentApi.deleteShipment(id);
            return id;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

const shipmentSlice= createSlice({
    name: "shipments",
    initialState,
    reducers: {
        setSelectedShipment(state, action: PayloadAction<Shipment | null>) {
            state.selectedShipment = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllShipments.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchAllShipments.fulfilled, (state, action) => {
                state.isLoading = false;
                state.shipments = action.payload;
            })
            .addCase(fetchAllShipments.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
        builder
            .addCase(fetchShipmentsByPhone.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchShipmentsByPhone.fulfilled, (state, action) => {
                state.isLoading = false;
                state.shipments = action.payload;
            })
            .addCase(fetchShipmentsByPhone.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
        builder
            .addCase(createShipment.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(createShipment.fulfilled, (state, action) => {
                state.isLoading = false;
                state.shipments.push(action.payload);
            })
            .addCase(createShipment.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
        builder
            .addCase(updateShipment.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateShipment.fulfilled, (state, action) => {
                state.isLoading = false;
                const index = state.shipments.findIndex((shipment) => shipment.id === action.payload.id);
                if (index !== -1) {
                    state.shipments[index] = action.payload;
                }
            })
            .addCase(updateShipment.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
        builder
            .addCase(deleteShipment.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(deleteShipment.fulfilled, (state, action) => {
                state.isLoading = false;
                state.shipments = state.shipments.filter((shipment) => shipment.id !== action.payload);
            })
            .addCase(deleteShipment.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const {setSelectedShipment, clearError} = shipmentSlice.actions;

export default shipmentSlice.reducer