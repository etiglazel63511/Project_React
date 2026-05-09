import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store/store';
import { setRecipes } from './store/recipesSlice';
import { setShoppingList } from './store/shoppingListSlice';
import './App.css';

// ייבוא כל הקומפוננטות
import RecipesList from './components/RecipesList';
import RecipeDetails from './components/RecipeDetails';
import AddRecipeForm from './components/AddRecipeForm';
import EditRecipeForm from './components/EditRecipeForm';
import ShoppingList from './components/ShoppingList';

// קומפוננטת ניווט עליון
const Navigation: React.FC = () => {
  // קבלת מיקום נוכחי באפליקציה
  const location = useLocation();
  // קריאת רשימת הקניות לספירת פריטים לא קנויים
  const shoppingList = useSelector((state: RootState) => state.shoppingList.shoppingList);
  const unboughtCount = shoppingList.filter(item => !item.isBought).length;

  return (
    <nav className="main-nav">
      <div className="nav-container">
        {/* לוגו האפליקציה */}
        <Link to="/" className="nav-logo">
          🍽️ Kitchen Craft
        </Link>
        {/* רשימת קישורי ניווט */}
        <ul className="nav-links">
          <li>
            {/* קישור לרשימת המתכונים עם class מותנה */}
            <Link 
              to="/recipes" 
              className={location.pathname === '/recipes' || location.pathname === '/' ? 'active' : ''}
            >
              כל המתכונים
            </Link>
          </li>
          <li>
            {/* קישור להוספת מתכון */}
            <Link 
              to="/add" 
              className={location.pathname === '/add' ? 'active' : ''}
            >
              + הוסף מתכון
            </Link>
          </li>
          <li>
            {/* קישור לרשימת קניות עם מונה פריטים */}
            <Link 
              to="/shopping-list" 
              className={`shopping-link ${location.pathname === '/shopping-list' ? 'active' : ''}`}
            >
              🛒 רשימת קניות
              {/* הצגת מונה פריטים לא קנויים */}
              {unboughtCount > 0 && <span className="badge">{unboughtCount}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

// קומפוננטת האפליקציה הראשית
const App: React.FC = () => {
  const dispatch = useDispatch();
  const recipes = useSelector((state: RootState) => state.recipes.recipes);
  const shoppingList = useSelector((state: RootState) => state.shoppingList.shoppingList);

  // useEffect לטעינת נתונים מ-localStorage בהפעלת האפליקציה
  useEffect(() => {
    const savedRecipes = localStorage.getItem('recipes');
    const savedShoppingList = localStorage.getItem('shoppingList');

    console.log('Loading from localStorage - savedRecipes:', savedRecipes);
    console.log('Loading from localStorage - savedRecipes type:', typeof savedRecipes);
    
    // טעינת מתכונים שמורים
    if (savedRecipes && savedRecipes !== '[]') {
      try {
        const recipes = JSON.parse(savedRecipes);
        console.log('Parsed recipes:', recipes);
        if (recipes.length > 0) {
          dispatch(setRecipes(recipes));
          return; // יציאה מוקדמת אם יש מתכונים שמורים
        }
      } catch (error) {
        console.error('Error loading recipes from localStorage:', error);
      }
    }
    
    // רק אם אין מתכונים שמורים, צור מתכון לדוגמה
    const sampleRecipe = {
      id: 'sample-1',
      title: 'עוגת שוקולד פשוטה',
      ingredients: [
        '2 כוסות קמח',
        '1 כוס סוכר',
        '3 ביצים',
        '1/2 כוס שמן',
        '1 כוס חלב',
        '3 כפות קקאו',
        '1 כפית אבקת אפייה'
      ],
      steps: [
        'חממו את התנור ל-180 מעלות',
        'ערבבו את כל המרכיבים היבשים בקערה גדולה',
        'הוסיפו את המרכיבים הרטובים וערבבו היטב',
        'יוצקים לתבנית משומנת',
        'אופים כ-45 דקות עד שקיסם יוצא נקי',
        'מצננים ומגישים'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
      category: 'קינוחים',
      servings: 8,
      isFavorite: false
    };
    dispatch(setRecipes([sampleRecipe]));
    
    // טעינת רשימת קניות שמורה
    if (savedShoppingList) {
      try {
        const shoppingList = JSON.parse(savedShoppingList);
        dispatch(setShoppingList(shoppingList));
      } catch (error) {
        console.error('Error loading shopping list from localStorage:', error);
      }
    }
  }, [dispatch]);

  // useEffect לשמירת מתכונים ב-localStorage כאשר הם משתנים
  useEffect(() => {
    // רק שומר אם יש מתכונים אמיתיים (לא רק מערך ריק)
    if (recipes.length > 0) {
      console.log('App: Saving recipes to localStorage:', recipes);
      console.log('App: Number of recipes to save:', recipes.length);
      localStorage.setItem('recipes', JSON.stringify(recipes));
      console.log('App: Recipes saved to localStorage');
    }
  }, [recipes]);

  // useEffect לשמירת רשימת קניות ב-localStorage
  useEffect(() => {
    localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
  }, [shoppingList]);

  return (
    <Router>
      <div className="app">
        {/* קומפוננטת ניווט עליון */}
        <Navigation />
        {/* תוכן ראשי של האפליקציה */}
        <main className="main-content">
          {/* הגדרת נתיבים (routes) לכל הקומפוננטות */}
          <Routes>
            <Route path="/" element={<RecipesList />} /> {/* דף בית */}
            <Route path="/recipes" element={<RecipesList />} /> {/* רשימת מתכונים */}
            <Route path="/recipes/:id" element={<RecipeDetails />} /> {/* פרטי מתכון */}
            <Route path="/recipes/:id/edit" element={<EditRecipeForm />} /> {/* עריכת מתכון */}
            <Route path="/add" element={<AddRecipeForm />} /> {/* הוספת מתכון */}
            <Route path="/shopping-list" element={<ShoppingList />} /> {/* רשימת קניות */}
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;