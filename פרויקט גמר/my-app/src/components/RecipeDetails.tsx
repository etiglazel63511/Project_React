// ייבוא ספריות React והוקים הנדרשים
import React from 'react';
// ייבוא hooks לניהול פרמטרים מה-URL ולניווט
import { useParams, useNavigate, Link } from 'react-router-dom';
// ייבוא Redux hooks לניהול מצב גלובלי
import { useSelector, useDispatch } from 'react-redux';
// ייבוא טיפוס RootState
import { RootState } from '../store/store';
// ייבוא פעולת מחיקת מתכון
import { deleteRecipe } from '../store/recipesSlice';
// ייבוא פעולת הוספת פריט לרשימת קניות
import { addItem } from '../store/shoppingListSlice';
// ייבוא ספריית uuid ליצירת מזהים ייחודיים
import { v4 as uuidv4 } from 'uuid';

// קומפוננטה להצגת פרטי מתכון מלא
const RecipeDetails: React.FC = () => {
  // חילוץ id המתכון מפרמטרי ה-URL
  const { id } = useParams<{ id: string }>();
  // hook לניווט בין דפים
  const navigate = useNavigate();
  // hook לשליחת פעולות ל-Redux store
  const dispatch = useDispatch();

  // חיפוש המתכון לפי ID ברשימת המתכונים מה-store
  const recipe = useSelector((state: RootState) => 
    state.recipes.recipes.find(r => r.id === id)
  );
  
  // קריאת רשימת הקניות לבדיקת פריטים קיימים
  const shoppingList = useSelector((state: RootState) => state.shoppingList.shoppingList);

  // אם המתכון לא נמצא, הצג הודעת שגיאה
  if (!recipe) {
    return (
      <div className="error-container">
        <h2>המתכון לא נמצא</h2>
        <button onClick={() => navigate('/recipes')} className="btn btn-primary">
          חזור לרשימת המתכונים
        </button>
      </div>
    );
  }

  // פונקציה להוספת כל המרכיבים לרשימת הקניות
  const handleAddAllToShopping = () => {
    recipe.ingredients.forEach(ing => {
      // בדיקה אם המרכיב כבר קיים ברשימת הקניות
      const existingItem = shoppingList.find(item => item.name === ing);
      // הוספה רק אם המרכיב לא קיים
      if (!existingItem) {
        dispatch(addItem({ id: uuidv4(), name: ing, isBought: false }));
      }
    });
    alert("כל המרכיבים נוספו לרשימת הקניות!");
  };

  // פונקציה להוספת מרכיב בודד לרשימת הקניות
  const handleAddSingleIngredient = (ingredient: string) => {
    dispatch(addItem({ id: uuidv4(), name: ingredient, isBought: false }));
    alert(`${ingredient} נוסף לרשימת הקניות!`);
  };

  // פונקציה למחיקת המתכון עם אישור מהמשתמש
  const handleDeleteRecipe = () => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את המתכון?')) {
      dispatch(deleteRecipe(recipe.id)); // מחיקה מה-store
      navigate('/recipes'); // חזרה לדף המתכונים
    }
  };

  return (
    <div className="recipe-details">
      {/* כותרת הדף עם כפתור חזרה ושם המתכון */}
      <div className="recipe-header">
        <button onClick={() => navigate('/recipes')} className="btn btn-secondary back-btn">
          ← חזור
        </button>
        <h1 className="recipe-title">{recipe.title}</h1>
      </div>

      {/* הצגת תמונת המתכון אם קיימת */}
      {recipe.imageUrl && (
        <div className="recipe-image-container">
          <img src={recipe.imageUrl} alt={recipe.title} className="recipe-image" />
        </div>
      )}
      
      {/* תוכן המתכון - מרכיבים ושלבים */}
      <div className="recipe-content">
        {/* סקציית המרכיבים */}
        <div className="ingredients-section">
          <div className="section-header">
            <h3>מרכיבים</h3>
            {/* כפתור להוספת כל המרכיבים לרשימת קניות */}
            <button onClick={handleAddAllToShopping} className="btn btn-primary">
              הוסף הכל לרשימת קניות
            </button>
          </div>
          {/* רשימת המרכיבים עם כפתור הוספה לכל מרכיב */}
          <ul className="ingredients-list">
            {recipe.ingredients.map((ing, index) => (
              <li key={index} className="ingredient-item">
                <span>{ing}</span>
                {/* כפתור להוספת מרכיב בודד */}
                <button 
                  onClick={() => handleAddSingleIngredient(ing)}
                  className="btn btn-small btn-outline"
                >
                  +
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* סקציית שלבי ההכנה */}
        <div className="steps-section">
          <h3>שלבי הכנה</h3>
          {/* רשימה ממוספרת של השלבים */}
          <ol className="steps-list">
            {recipe.steps.map((step, index) => (
              <li key={index} className="step-item">
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* פעולות על המתכון */}
      <div className="recipe-actions">
        {/* קישור לעריכת המתכון */}
        <Link to={`/recipes/${recipe.id}/edit`} className="btn btn-success">
          ערוך מתכון
        </Link>
        {/* כפתור מחיקת המתכון */}
        <button onClick={handleDeleteRecipe} className="btn btn-danger">
          מחק מתכון
        </button>
      </div>
    </div>
  );
};

// ייצוא הקומפוננטה לשימוש באפליקציה
export default RecipeDetails;