import { useState } from "react";
import { UseFetch } from "../hook/UseFetch";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import type { Meal } from "../type";
import { useNavigate } from "react-router-dom";


export default function Home(){
    const [query, setQuery] = useState("Chicken");
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

    const {data, load, error} = UseFetch<{meals : Meal[] | null }>(url);
    const navigate = useNavigate();
    

    const meal = data?.meals ?? [];
    const handleSearch = (text : string) =>{
        setQuery(text);
    }

    return (
        <div style={{ padding: "20px" }}>
            <SearchBar onsearch = {handleSearch} />

 {load && <p>Loading recipes...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

        {!load && meal.length ===0  && <p>No meals found for "{query}"</p> }

        <div className="main_reciprt">
            {meal.map((e)=>(
                <RecipeCard key={e.idMeal} meal={e} onView={(id)=> navigate(`/meal/${id}`)}/> ))}
        </div>

        </div>
    )

} 