import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Recipe } from '../types/types';

// הגדרת ממשק למצב ה-slice
interface RecipesState {
  recipes: Recipe[]; // מערך של כל המתכונים
}

// מצב התחלתי של ה-slice
const initialState: RecipesState = {
  recipes: [], // מתחיל עם מערך ריק
};

// יצירת Redux slice לניהול מתכונים
const recipesSlice = createSlice({
  name: 'recipes', 
  initialState,
  reducers: {
    addRecipe: (state, action: PayloadAction<Recipe>) => {
      console.log('Redux: Adding recipe to state:', action.payload);
      state.recipes.push(action.payload);
      console.log('Redux: New recipes array length:', state.recipes.length);
    },
    editRecipe: (state, action: PayloadAction<Recipe>) => {
      const index = state.recipes.findIndex(r => r.id === action.payload.id);
      if (index !== -1) state.recipes[index] = action.payload; 
    },
    deleteRecipe: (state, action: PayloadAction<string>) => {
      state.recipes = state.recipes.filter(r => r.id !== action.payload); 
    },
    // פעולה להחלפת סטטוס מועדף של מתכון
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const recipe = state.recipes.find(r => r.id === action.payload);
      if (recipe) {
        recipe.isFavorite = !recipe.isFavorite;
      }
    },
    setRecipes: (state, action: PayloadAction<Recipe[]>) => {
      state.recipes = action.payload;
    }
  }
});

export const { addRecipe, editRecipe, deleteRecipe, toggleFavorite, setRecipes } = recipesSlice.actions;

export default recipesSlice.reducer;