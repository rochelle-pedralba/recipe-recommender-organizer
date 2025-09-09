import { Outlet } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useLocation } from "react-router-dom";
import { API_BASE_URL } from "../config/api";
import Sidebar from "./Sidebar"
import axios from "axios"


export default function Dashboard() {

    const [recipes, setRecipes] = useState([])
    const [welcomeMessage, setWelcomeMessage] = useState(true)
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.pathname === "/dashboard/" || location.pathname === "/dashboard") {
            setWelcomeMessage(true);
        } else
            setWelcomeMessage(false)
    }, [location.pathname]);


    const fetchRecipes = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/view-recipe`, {
            withCredentials: true,
            });

            setRecipes(response.data);
        } catch (error) {
            console.error("Error fetching recipes:", error);
        }
        };
    

    const deleteRecipe = async (id) => {
        try {
            const response = await axios.delete(`${API_BASE_URL}/delete-recipe/${id}`, {
            withCredentials: true,
            });

            fetchRecipes()
        } catch (error) {
            console.error("Error fetching recipes:", error);
        }
        };


    useEffect(() => {
        fetchRecipes();
    }, [location.state?.refresh]);


    function toggleViewRecipe(id) {
        const recipeId = recipes.find(recipe => recipe.id === id)
        navigate("/dashboard/view-recipe", { state: { recipe: recipeId } });
    }

    function toggleCreateRecipe() {
        navigate("/dashboard/create-recipe");
    }

    const toggleDelete = (index) => {
        const confirmed = window.confirm("Are you sure you want to delete this item?");

        if (confirmed) {
            deleteRecipe(recipes[index].id)
        }
    };

    const recipeElement = recipes.map(
        (recipe, index) => <li key={recipe.id}><button className="view-recipe" onClick={() => toggleViewRecipe(recipe.id)}>{recipe?.title}</button>
        <button onClick={() => toggleDelete(index)} className="delete-recipe"><img src="/assets/delete.png" /></button></li>
    )


    return(
        <>
            <main className="dashboard">
                <Sidebar recipeElement={recipeElement} toggle={toggleCreateRecipe} />
                {welcomeMessage ? <h1 className="welcome-message">Create a recipe to start cooking!</h1> : null}
                <Outlet />
            </main>
        </>
    )
}