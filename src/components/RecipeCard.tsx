import { useContext } from "react";
import { FavoritesContext } from "../context/FavoriteContext";
import type { Meal } from "../type";


type Props = {
    meal: Meal;
    onView?: (idMeal: string) => void;
}

export default function RecipeCard({ meal, onView } : Props ){
    const { favorites, addToFavorites, removeFromFavorites} = useContext(FavoritesContext);

    const isFav = favorites.some((item)=> item.idMeal === meal.idMeal);



    return(
        <div className="Recipt-card">
                 <img src={meal.strMealThumb} alt="" className="Recipt_img"/>  
                 <h2 className="Recipt_title">{meal.strMeal}</h2>
                 <div className="buton_main">
                    <button className="Recipt_button" onClick={()=> 
                    isFav ? removeFromFavorites(meal.idMeal): addToFavorites(meal)}>{isFav ? "Remove Favorite" : "Add Favorite"}
                </button>
                {onView && (<button onClick={() => onView(meal.idMeal)} className="view_button"> View </button> )} </div>             
        </div>
    )

}