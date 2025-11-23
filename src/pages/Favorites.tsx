import { useContext } from "react";
import { FavoritesContext } from "../context/FavoriteContext";
import RecipeCard from "../components/RecipeCard";

export default function Favorites(){
    const {favorites} = useContext(FavoritesContext);

    return (
        <div style={{ padding: "20px" }}>
             <h2>Your Favorite Recipes</h2>
              {favorites.length === 0 && <p>No favorites added yet.</p>}
              <div className="Favorite-card">
                {favorites.map((meals)=> (
                    <RecipeCard key={meals.idMeal} meal={meals} />
                ))}

              </div>
        </div>
    )
}