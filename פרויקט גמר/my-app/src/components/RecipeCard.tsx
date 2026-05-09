import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toggleFavorite } from '../store/recipesSlice';
import { Recipe } from '../types/types';

// הגדרת ממשק Props לקומפוננטה
interface Props {
  recipe: Recipe; // אובייקט המתכון להצגה
}

// קומפוננטת כרטיס מתכון - מציגה מתכון בתצוגת כרטיס קומפקטית
const RecipeCard: React.FC<Props> = ({ recipe }) => {
  const dispatch = useDispatch();

  // פונקציה לטיפול בלחיצה על כפתור המועדפים
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    dispatch(toggleFavorite(recipe.id)); 
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image">
        {recipe.imageUrl ? (
          <img src={recipe.imageUrl} alt={recipe.title} />
        ) : (
          <div className="no-image">🍳</div>
        )}
        <button 
          onClick={handleToggleFavorite}
          className={`favorite-btn ${recipe.isFavorite ? 'favorite' : ''}`} 
        >
          {recipe.isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
     
      <div className="recipe-content">
        <h3 className="recipe-title">{recipe.title}</h3>
        <div className="recipe-info">
          <span className="recipe-ingredients-count">{recipe.ingredients.length} מרכיבים</span>
          <span className="recipe-servings">{recipe.servings} מנות</span>
        </div>
      
        <Link to={`/recipes/${recipe.id}`} className="view-recipe-btn">
          צפה במתכון
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;