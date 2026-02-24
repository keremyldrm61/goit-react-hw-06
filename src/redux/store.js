import { configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import contactsReducer from "./contactsSlice";
import filtersReducer from "./filtersSlice";

const contactsPersistConfig = {
  key: "contacts",
  storage,
  whitelist: ["items"], // Sadece items alanını kaydetmek için
};

// Reducer'ı sarmalayarak o slice'ın state'inin kalıcı (persist) olmasını sağlar.
// contactsReducer artık localStorage'a yazılır ve sayfa yenilense bile geri yüklenir.
const persistedContactReducer = persistReducer(
  contactsPersistConfig,
  contactsReducer,
);

export const store = configureStore({
  reducer: {
    contacts: persistedContactReducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // FLUSH: Persist kuyruğundaki bekleyen yazma işlemlerini zorla tamamlar. Genelde redux-persist iç mekanizması kullanır.
        // REHYDRATE: localStorage'daki verinin Redux store'a geri yüklendiğini gösteren action'dır. App açıldığında tetiklenir.
        // PAUSE: Persist işlemini geçici olarak durdurur. Örneğin kritik bir işlem sırasında yazmayı durdurmak için.
        // PERSIST: Persist sürecini başlatan action'dır. persistStore çağrıldığında tetiklenir.
        // PURGE: Storage'daki kayıtlı veriyi tamamen siler. Örneğin logout sonrası temizleme.
        // REGISTER: Persist edilen reducer'ların kayıt sürecinde kullanılır. İç mekanizma action'ıdır.

        // Redux Toolkit'in serializableCheck middleware'i normalde:
        // ❌ Non-serializable action görünce uyarı verir.
        // Ama redux-persist bu action'larda serializable olmayan değerler kullanır.
        // Bu yüzden Redux uyarı vermesin diye ignore ediyoruz.
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Store için persist işlemini başlatır ve rehydration (geri yükleme) sürecini yönetir.
// Uygulama açıldığında localStorage'daki veriyi Redux store'a geri yükler.
export const persistor = persistStore(store);
