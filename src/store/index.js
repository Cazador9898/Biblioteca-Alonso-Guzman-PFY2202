import {configureStore} from '@reduxjs/toolkit';
import {libraryReducer} from './librarySlice.js';
export const makeStore=()=>configureStore({reducer:{library:libraryReducer}});
export const store=makeStore();
