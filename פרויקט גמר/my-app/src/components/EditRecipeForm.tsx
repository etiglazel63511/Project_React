import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { editRecipe } from '../store/recipesSlice';
import { RootState } from '../store/store';
import { Recipe } from '../types/types';

// קומפוננטה לטופס עריכת מתכון קיים
const EditRecipeForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const recipe = useSelector((state: RootState) => 
    state.recipes.recipes.find(r => r.id === id)
  );

  const nameInputRef = useRef<HTMLInputElement>(null);

  // state לניהול נתוני הטופס - מאותחל עם ערכי המתכון הקיים
  const [title, setTitle] = useState(''); 
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState(''); 
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('עיקריות'); 
  const [servings, setServings] = useState(4); 
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // useEffect שרץ כאשר המתכון נטען או משתנה
  useEffect(() => {
    if (recipe) {
      // מילוי השדות עם נתוני המתכון הקיים
      setTitle(recipe.title);
      setIngredients(recipe.ingredients.join(', ')); 
      setSteps(recipe.steps.join('\n')); 
      setImageUrl(recipe.imageUrl || ''); 
      setCategory(recipe.category || 'עיקריות'); 
      setServings(recipe.servings || 4);
    }
    nameInputRef.current?.focus();
  }, [recipe]);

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

  // פונקציה לבדיקת תקינות הטופס
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
  
    if (!title.trim()) {
      newErrors.title = 'שם המתכון הוא שדה חובה';
    }
    
    if (!ingredients.trim()) {
      newErrors.ingredients = 'מרכיבים הם שדה חובה';
    }
    
    if (!steps.trim()) {
      newErrors.steps = 'שלבי הכנה הם שדה חובה';
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // פונקציה לטיפול בשליחת הטופס
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // מונע רענון דף

    if (!validateForm()) {
      return;
    }

    // יצירת אובייקט מתכון מעודכן
    const updatedRecipe: Recipe = {
      id: recipe.id, 
      title: title.trim(), 
      ingredients: ingredients.split(',').map(i => i.trim()).filter(i => i),
      steps: steps.split('\n').map(s => s.trim()).filter(s => s),
      imageUrl: imageUrl.trim() || null,
      category: category,
      servings: servings,
    };

    // שליחת המתכון המעודכן ל-Redux store
    dispatch(editRecipe(updatedRecipe));
    // ניווט חזרה לדף פרטי המתכון
    navigate(`/recipes/${recipe.id}`);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <button onClick={() => navigate(`/recipes/${recipe.id}`)} className="btn btn-secondary back-btn">
          ← חזור
        </button>
        <h2>עריכת מתכון</h2>
      </div>
      <form onSubmit={handleSubmit} className="recipe-form">
        <div className="form-group">
          <label htmlFor="title">שם המתכון *</label>
          <input 
            id="title"
            ref={nameInputRef}
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            className={errors.title ? 'error' : ''} 
            placeholder="הכנס שם מתכון"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="ingredients">מרכיבים *</label>
          <textarea 
            id="ingredients"
            value={ingredients} 
            onChange={(e) => setIngredients(e.target.value)}
            className={errors.ingredients ? 'error' : ''}
            placeholder="הפרד בין מרכיבים בפסיקים"
            rows={4} 
          />
          {errors.ingredients && <span className="error-message">{errors.ingredients}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="steps">שלבי הכנה *</label>
          <textarea 
            id="steps"
            value={steps} 
            onChange={(e) => setSteps(e.target.value)}
            className={errors.steps ? 'error' : ''}
            placeholder="כל שלב בשורה חדשה"
            rows={6}
          />
          {errors.steps && <span className="error-message">{errors.steps}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="category">קטגוריה *</label>
          <select 
            id="category"
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="form-select"
          >
            <option value="עיקריות">עיקריות</option>
            <option value="מנות ראשונות">מנות ראשונות</option>
            <option value="קינוחים">קינוחים</option>
            <option value="מאפים">מאפים</option>
            <option value="משקאות">משקאות</option>
            <option value="סלטים">סלטים</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="servings">מספר מנות *</label>
          <input 
            id="servings"
            type="number" 
            min="1" 
            max="20" 
            value={servings} 
            onChange={(e) => setServings(parseInt(e.target.value) || 1)} 
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="imageUrl">קישור לתמונה (אופציונלי)</label>
          <input 
            id="imageUrl"
            type="url" 
            value={imageUrl} 
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            שמור שינויים
          </button>
          <button type="button" onClick={() => navigate(`/recipes/${recipe.id}`)} className="btn btn-outline">
            בטל
          </button>
        </div>
      </form>
    </div>
  );
};
export default EditRecipeForm;