import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState } from '../store/store';
import RecipeCard from './RecipeCard';

// קומפוננטה לרשימת המתכונים עם חיפוש וסינון
const RecipesList: React.FC = () => {
  const recipes = useSelector((state: RootState) => state.recipes.recipes);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('הכל');

  const categories = ['הכל', 'מועדפים', 'עיקריות', 'מנות ראשונות', 'קינוחים', 'מאפים', 'משקאות', 'סלטים'];

  // סינון המתכונים לפי חיפוש וקטגוריה
  const filteredRecipes = recipes.filter(recipe => {
    // בדיקה אם המתכון תואם לחיפוש (בשם או במרכיבים)
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    // בדיקה אם המתכון תואם לקטגוריה הנבחרת
    let matchesCategory = true;
    if (selectedCategory === 'מועדפים') {
      matchesCategory = recipe.isFavorite === true;
    } else if (selectedCategory !== 'הכל') {
      matchesCategory = recipe.category === selectedCategory;
    }
    
    return matchesSearch && matchesCategory;
  });

  // קיבוץ המתכונים לפי קטגוריות לתצוגה מסודרת
  const groupedRecipes = categories.reduce((acc, category) => {
    if (category === 'הכל' || category === 'מועדפים') return acc;
    const categoryRecipes = filteredRecipes.filter(recipe => recipe.category === category);
    if (categoryRecipes.length > 0) {
      acc[category] = categoryRecipes;
    }
    return acc;
  }, {} as Record<string, typeof recipes>);

  return (
    <div className="recipes-page">
      <div className="recipes-header">
        <h1>המתכונים שלי</h1>
        <div className="recipes-stats">
          <span className="recipe-count">{recipes.length} מתכונים</span>
        </div>
      </div>
      {recipes.length > 0 && (
        <>
          <div className="search-container">
            <input
              type="text"
              placeholder="חפש מתכון או מרכיב..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="category-filter">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`btn btn-small ${selectedCategory === category ? 'btn-primary' : 'btn-outline'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </>
      )}
    
      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🍳</div>
          <h3>אין עדיין מתכונים</h3>
          <p>הגיע הזמן להוסיף את המתכון הראשון שלך!</p>
          <Link to="/add" className="btn btn-primary">
            + הוסף מתכון ראשון
          </Link>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="no-results">
          <p>לא נמצאו מתכונים התואמים לחיפוש "{searchTerm}"</p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('הכל'); }} 
            className="btn btn-secondary"
          >
            נקה חיפוש
          </button>
        </div>
      ) : selectedCategory === 'הכל' ? (

        <>
          {searchTerm && (
            <div className="search-results">
              נמצאו {filteredRecipes.length} מתכונים עבור "{searchTerm}"
            </div>
          )}
          {Object.entries(groupedRecipes).map(([category, categoryRecipes]) => (
            <div key={category} className="category-section">
              <h2 className="category-title">{category}</h2>
              <div className="recipes-grid">
                {categoryRecipes.map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          {searchTerm && (
            <div className="search-results">
              נמצאו {filteredRecipes.length} מתכונים עבור "{searchTerm}"
            </div>
          )}
          <div className="recipes-grid">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default RecipesList;