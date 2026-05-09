import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem } from '../types/types';

// הגדרת ממשק למצב ה-slice
interface ShoppingState {
  shoppingList: ShoppingItem[]; // מערך של פריטי רשימת הקניות
}

// מצב התחלתי של ה-slice
const initialState: ShoppingState = {
  shoppingList: [], // מתחיל עם רשימה ריקה
};

// יצירת Redux slice לניהול רשימת הקניות
const shoppingListSlice = createSlice({
  name: 'shoppingList', 
  initialState, 
  reducers: {
    addItem: (state, action: PayloadAction<ShoppingItem>) => {
      state.shoppingList.push(action.payload);
    },
    toggleBought: (state, action: PayloadAction<string>) => {
      const item = state.shoppingList.find(i => i.id === action.payload);
      if (item) {
        item.isBought = !item.isBought; 
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.shoppingList = state.shoppingList.filter(i => i.id !== action.payload);
    },
    clearList: (state) => {
      state.shoppingList = [];
    },
    // פעולה לקביעת כל רשימת הקניות (לטעינה מ-localStorage)
    setShoppingList: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.shoppingList = action.payload; 
    }
  }
});

export const { addItem, toggleBought, removeItem, clearList, setShoppingList } = shoppingListSlice.actions;

export default shoppingListSlice.reducer;