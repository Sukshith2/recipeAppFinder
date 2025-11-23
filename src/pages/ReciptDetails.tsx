import { useParams } from "react-router-dom"
import { UseFetch } from "../hook/UseFetch";
import type { Meal } from "../type";



export default function ReciptDetails(){
    const { id } = useParams();
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;

    const { data, load , error} = UseFetch<{ meals : Meal[] | null}>(url);
    const meal = data?.meals?.[0];
    if (load) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!meal) return <p>No recipe found.</p>;


  const ingredients = [];
  for(let i =0; i<= 20; i++){
    const ing = meal[`strIngredient${i}` as keyof Meal];
    const mesure = meal[`strMeasure${i}` as keyof Meal];
    if (ing) ingredients.push(`${ing} - ${mesure}`);
  }



  return (
    <div style={{ padding: "20px" }}>
        <h2 style={{marginBottom:"20px"}}>{meal.strMeal}</h2>
        <div style={{display:"flex", gap:"30px"}}>
        <div>
        <img src={meal.strMealThumb} alt="" />
        </div>
        <div>
            <p><strong>Category:</strong>{meal.strCategory}</p>
         <p><strong>Area:</strong> {meal.strArea}</p>
          <h3 style={{ marginTop: "20px" }}>Ingredients</h3>
         <ul>
            {ingredients.map((item, idx)=>(
                <li key={idx}>{item}</li>

            ))}
         </ul>
          <h3 style={{ marginTop: "20px" }}>Instructions</h3>
      <p style={{ maxWidth: "700px", lineHeight: "1.6" }}>
        {meal.strInstructions}
      </p>

        </div>
        </div>
        
    </div>
  )
}