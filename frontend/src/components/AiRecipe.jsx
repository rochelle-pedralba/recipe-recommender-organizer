import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/api";
import axios from "axios"

export default function AiRecipe(props) {

    const navigate = useNavigate()

    function handleDelete() {
        const confirmed = window.confirm("Are you sure you want to delete this item?");
        if (confirmed) {
            props.deleteRecipe()
        }
    };

    const formattedGeneratedRecipe = {
            name: props.recipe
                .split("\n")
                .find(items => items.startsWith("###")) // ✅ get the first match only
                ?.replace(/^#+/, "")
                .trim() || "",
            ingredients: props.recipe
                .split("\n")
                .filter(items => items[0] === "*")
                .map(item => (item.replace(/^\*+/, ""))
                .trim()),
            procedure: props.recipe
                .split("\n")
                .filter(items => /^\d+$/.test(items[0]))
                .map(item => (item.replace(/^\d+\.\s*/, ""))
                .trim())}

    const ingredientElement = formattedGeneratedRecipe.ingredients.map((ingredient, index) => ingredient === "" ? <br/> : <li key={index}>{ingredient}</li>)
    const procedureElement = formattedGeneratedRecipe.procedure.map((ingredient, index) => ingredient === "" ? <br/> : <li key={index}>{ingredient}</li>)


    console.log("Payload being sent:", {
    title: formattedGeneratedRecipe.name,
    ingredients: formattedGeneratedRecipe.ingredients,
    procedure: formattedGeneratedRecipe.procedure,
    }); 

    const saveRecipe = async () => {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/create-recipe`,
                {
                    title: formattedGeneratedRecipe.name,
                    ingredients: formattedGeneratedRecipe.ingredients,
                    procedure: formattedGeneratedRecipe.procedure,
                },
                {
                    withCredentials: true,
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
            navigate("/dashboard/", { state: { refresh: true } });
        } catch (error) {
            console.error("Error fetching recipes:", error);
        }
    };

    return(
        <>
            <div className='suggested-recipe-title'>
                <h2>Recommended Recipe:</h2>
            </div>
            <section className="suggested-recipe-container" aria-live='polite'>
                <button  onClick={handleDelete}><img alt="delete picture" src="/assets/delete.png" /></button>
                <h1>{formattedGeneratedRecipe.name}</h1>
                <p>Ingredients</p>
                <ul>
                {ingredientElement}
                </ul>
                <p>Procedure</p>
                <ol>
                    {procedureElement}
                </ol>
                <div className='save-recipe-container'>
                    <button onClick={saveRecipe} >Save this recipe!</button>
                </div>
            </section>
        </>

    )
}