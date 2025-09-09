import { useLocation } from "react-router-dom"
import { useNavigate } from "react-router-dom";

export default function ViewRecipe() {
    const { state } = useLocation();
    const recipe = state?.recipe;
    const navigate = useNavigate()

    function navigateEditRecipe() {
        navigate("/dashboard/edit-recipe", { state: { recipe: recipe } });
    }

    return (
        <main className="recipe-container-view">
            <section>
                <div className="edit-recipe-container">
                    <button onClick={navigateEditRecipe} ><img src="/assets/edit-recipe.png" /></button>
                </div>
                <h1>{recipe.title}</h1>
                <h2>Ingredients</h2>
                <ul>
                    {recipe.ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)}
                </ul>
                <h2>Procedure</h2>
                <ol>
                    {recipe.procedure.map((procedure, index) => <li key={index}>{procedure}</li>)}
                </ol>
            </section>
        </main>
    )
}