import { configureStore } from '@reduxjs/toolkit';
import recipesReducer from './recipesSlice';
import shoppingListReducer from './shoppingListSlice';

// יצירת ה-Redux store הראשי של האפליקציה
export const store = configureStore({
  reducer: {
    recipes: recipesReducer, // reducer לניהול מתכונים
    shoppingList: shoppingListReducer, // reducer לניהול רשימת קניות
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;