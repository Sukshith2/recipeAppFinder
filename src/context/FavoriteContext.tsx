import { createContext, useState, type ReactNode } from "react";

export type RecipeType = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};


type FavoritesContextType = {
  favorites: RecipeType[];
  addToFavorites: (recipe: RecipeType) => void;
  removeFromFavorites: (idMeal: string) => void;
};

export const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addToFavorites: () => {},
  removeFromFavorites: () => {},
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<RecipeType[]>([]);

  const addToFavorites = (recipe: RecipeType) => {
    setFavorites((prev) => {
      // avoid duplicate favorites
      if (prev.some((item) => item.idMeal === recipe.idMeal)) {
        return prev;
      }
      return [...prev, recipe];
    });
  };

  const removeFromFavorites = (idMeal: string) => {
    setFavorites((prev) => prev.filter((item) => item.idMeal !== idMeal));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
