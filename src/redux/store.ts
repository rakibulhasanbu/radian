import authReducer from "@/features/auth/slice";
import { api } from "@/redux/api";
import cartReducer from "@/redux/slices/cart-slice";
import uiReducer from "@/redux/slices/ui-slice";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";

import { storage } from "./storage";

const STORE_KEY_PREFIX = "temp";

const persistConfig = {
  auth: {
    key: `${STORE_KEY_PREFIX}_auth`,
    storage: storage,
    whitelist: ["accessToken", "user"],
  },
  cart: {
    key: `${STORE_KEY_PREFIX}_cart`,
    storage: storage,
    whitelist: ["items"],
  },
};

const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  auth: persistReducer(persistConfig.auth, authReducer),
  cart: persistReducer(persistConfig.cart, cartReducer),
  ui: uiReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  devTools: false,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
});

export const persister = persistStore(store);
