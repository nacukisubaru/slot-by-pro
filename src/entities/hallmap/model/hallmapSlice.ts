import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getHallmapResources, getResourcesState } from './hallmapThunk';
import { mapResourcesHallmap } from '../lib/mappingHallmapResources';
import { HallmapResources, HallmapState, ResourcesState } from './types';
import { resourceStateMock } from './mock';
import { Table } from 'shared/lib/core';

const initialState: HallmapState = {
    resources: [],
    resourceTypes: [],
    layoutItems: [],
    hallmapTables: [],
    resourcesState: [],
    selectedTables: [],
    loading: false,
    error: null
};

const hallmapSlice = createSlice({
    name: 'resources',
    initialState,
    reducers: {
        selectTable: (state, action: PayloadAction<{table: Table}>) => {
            state.selectedTables.push(action.payload.table);
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getHallmapResources.pending, (state) => {
            state.loading = true;
            state.error = null;
        }).
        addCase(getHallmapResources.fulfilled, (state, action: PayloadAction<HallmapResources>) => {
            state.resources = action.payload.resources;
            state.resourceTypes = action.payload.resourceTypes;
            state.layoutItems = action.payload.layoutItems;

            const hallmapTables = mapResourcesHallmap({
                resources: state.resources,
                resourceTypes: state.resourceTypes,
                layoutItems: state.layoutItems
            });

            if (hallmapTables) {
                state.hallmapTables = hallmapTables;
            }

            state.loading = false;
        })  
        .addCase(getHallmapResources.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? null;
        })
        
        
        .addCase(getResourcesState.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(getResourcesState.fulfilled, (state, action: PayloadAction<ResourcesState[]>) => {
            state.resourcesState = action.payload;
            state.resourcesState = resourceStateMock;
        })
        .addCase(getResourcesState.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? null;
        })
    }
});

export const { actions, reducer } = hallmapSlice;
export const hallmapReducer = reducer;
export const { selectTable } = actions;