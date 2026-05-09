import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { clearList } from '../store/shoppingListSlice';
import IngredientItem from './IngredientItem';

// קומפוננטה לרשימת הקניות האינטראקטיבית
const ShoppingList: React.FC = () => {
  const list = useSelector((state: RootState) => state.shoppingList.shoppingList);
  const dispatch = useDispatch();

  // סינון הפריטים שכבר נקנו
  const boughtItems = list.filter(item => item.isBought);
  // סינון הפריטים שעדיין לא נקנו 
  const unboughtItems = list.filter(item => !item.isBought);

  // פונקציה למחיקת כל הרשימה עם אישור מהמשתמש
  const handleClearList = () => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את כל הרשימה?')) {
      dispatch(clearList()); 
    }
  };

  return (
    <div className="recipes-page">
      <div className="recipes-header shopping-list-header">
        <h1>רשימת הקניות שלי</h1>
        {list.length > 0 && (
          <button onClick={handleClearList} className="btn btn-danger">
            מחק את כל הרשימה
          </button>
        )}
      </div>
      
      {list.length === 0 ? (
        <div className="empty-list">
          <div className="empty-icon">🛍️</div>
          <h3>הרשימה ריקה</h3>
          <p>הוסף מרכיבים מהמתכונים שלך!</p>
        </div>
      ) : (
        <div className="shopping-content">
          {unboughtItems.length > 0 && (
            <div className="shopping-section">
              <h3 className="section-title">לקנות ({unboughtItems.length})</h3>
              <div className="items-list">
                {unboughtItems.map(item => (
                  <IngredientItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
          
          {boughtItems.length > 0 && (
            <div className="shopping-section bought-section">
              <h3 className="section-title">נקנו ({boughtItems.length})</h3>
              <div className="items-list">
                {boughtItems.map(item => (
                  <IngredientItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ShoppingList;