// הגדרת ממשק למתכון
export interface Recipe {
  id: string; // מזהה ייחודי למתכון
  title: string; // שם המתכון
  ingredients: string[]; // מערך מרכיבים
  steps: string[]; // מערך שלבי הכנה
  imageUrl: string | null; // קישור לתמונה (אופציונלי)
  category: string; // קטגוריית המתכון
  servings: number; // מספר מנות
  isFavorite?: boolean; // האם המתכון מועדף (אופציונלי)
}

// הגדרת ממשק לפריט ברשימת קניות
export interface ShoppingItem {
  id: string; // מזהה ייחודי לפריט
  name: string; // שם המרכיב
  isBought: boolean; // האם הפריט נקנה
}