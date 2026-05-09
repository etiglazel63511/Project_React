import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleBought, removeItem } from '../store/shoppingListSlice';
import { ShoppingItem } from '../types/types';

// הגדרת ממשק Props לקומפוננטה
interface Props { 
  item: ShoppingItem; // פריט רשימת הקניות להצגה
}

// קומפוננטת פריט ברשימת הקניות - מציגה פריט בודד עם אפשרויות פעולה
const IngredientItem: React.FC<Props> = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className={`ingredient-item ${item.isBought ? 'bought' : ''}`}>
      <div className="ingredient-content">
        <span className="ingredient-name">{item.name}</span>
      </div>
      
      <div className="ingredient-actions">
        <button 
          onClick={() => dispatch(toggleBought(item.id))}
          className={`btn btn-small ${item.isBought ? 'btn-secondary' : 'btn-success'}`} 
        >
          {item.isBought ? 'בטל' : '✓'}
        </button>

        <button 
          onClick={() => dispatch(removeItem(item.id))} 
          className="btn btn-small btn-danger"
        >
          מחק
        </button>
      </div>
    </div>
  );
};

export default IngredientItem;