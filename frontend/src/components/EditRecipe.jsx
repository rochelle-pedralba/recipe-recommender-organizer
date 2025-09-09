import { useLocation } from "react-router-dom"
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/api";
import axios from "axios"

export default function EditRecipe() {

    const navigate = useNavigate()

    const { state } = useLocation();
    const recipe = state?.recipe;

    const [titleEditing, setTitleEditing] = useState(false);
    const [ingredientEditing, setIngredientEditing] = useState(false);
    const [procedureEditing, setProcedureEditing] = useState(false);

    const ingredientTextRef = useRef(null);
    const ingredientUlRef = useRef(null);
    const [ulHeight, setUlHeight] = useState(0);

    const procedureTextRef = useRef(null);
    const procedureOlRef = useRef(null);
    const [olHeight, setOlHeight] = useState(0);

    const handleIngredientChange = (e) => {
        e.target.style.height = "auto";
        e.target.style.height = e.target.scrollHeight + "px";

        if (ingredientTextRef.current) {
            setUlHeight(e.target.style.height);
        }
    };

    const handleProcedureChange = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";

    if (procedureTextRef.current) {
        setOlHeight(e.target.style.height);
    }};

    // Ingredient adjust textarea and ul element height
    useEffect(() => {
        const el = ingredientUlRef.current;
        if (el) {
            el.style.height = "auto";        // reset
            el.style.height = el.scrollHeight + "px"; // set to content height
            setUlHeight(el.style.height)
        }
    }, []);

    // Procedure adjust textarea and ol element height
    useEffect(() => {
        const el = procedureOlRef.current;
        if (el) {
            el.style.height = "auto";
            el.style.height = el.scrollHeight + "px";
            setOlHeight(el.style.height)
        }
    }, []);


    const [titleSession, setTitleSession] = useState(
        JSON.parse(sessionStorage.getItem(`title-${recipe?.id}`)) || recipe?.title || "error loading recipe name"
    )

    const [ingredientSession, setIngredientSession] = useState(
        JSON.parse(sessionStorage.getItem(`ingredient-${recipe?.id}`)) || recipe?.ingredients.join("\n") || "error loading ingredients"
    );

    const [procedureSession, setProcedureSession] = useState(
        JSON.parse(sessionStorage.getItem(`procedure-${recipe?.id}`)) || recipe?.procedure.join("\n") || "error loading procedure"
    );


    useEffect(() => {
        sessionStorage.setItem(`title-${recipe.id}`, JSON.stringify(titleSession));
    }, [titleSession]);

    useEffect(() => {
        sessionStorage.setItem(`ingredient-${recipe.id}`, JSON.stringify(ingredientSession));
    }, [ingredientSession]);

    useEffect(() => {
        sessionStorage.setItem(`procedure-${recipe.id}`, JSON.stringify(procedureSession));
    }, [procedureSession]);


    const ingredientElement = ingredientSession
        .split("\n")
        .map((ingredient, index) => ingredient === "" ? <br/> : <li key={index}>{ingredient}</li>)

    const procedureElement = procedureSession
        .split("\n")
        .map((recipeProcedure, index) => recipeProcedure === "" ? <br/> : <li key={index}>{recipeProcedure}</li>)


    function saveRecipeChanges() {
        editRecipe(recipe.id)
    }

    function returnRecipeView() {
        navigate("/dashboard/view-recipe", { state: { recipe: recipe } });
    }

    const editRecipe = async (id) => {
        try {
            const response = await axios.put(
                `${API_BASE_URL}/edit-recipe/${id}`,
                {
                    title: titleSession,
                    ingredients: ingredientSession
                        .split("\n")
                        .filter(item => item
                        .trim() !== ""),
                    procedure: procedureSession
                        .split("\n")
                        .filter(item => item
                        .trim() !== ""),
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
        <main className="recipe-container-view">

            <div className="button-container">
                <button onClick={saveRecipeChanges} className="save-recipe">Save Recipe</button>
                <button onClick={returnRecipeView} className="clear-recipe">Cancel</button>
            </div>

            <section>
                {titleEditing ?
                (<input
                    type="text"
                    value={titleSession} 
                    onChange={(e) => setTitleSession(e.target.value)} 
                    onBlur={() => setTitleEditing(false)} 
                    autoFocus />) :
                (<h1
                    onClick={() => setTitleEditing(true)}>{titleSession}
                </h1>)}
                <h2>Ingredients</h2>
                <ul onClick={() => setIngredientEditing(true)} 
                    ref={ingredientUlRef}
                    style={{ height: ulHeight ? ulHeight : "auto" }}>
                    {ingredientEditing ?
                    (<textarea
                        ref={ingredientTextRef}
                        value={ingredientSession} 
                        onChange={(e) => {setIngredientSession(e.target.value); handleIngredientChange(e)}} 
                        onBlur={() => {setIngredientEditing(false)}} 
                        autoFocus
                        style={{ height: ulHeight ? ulHeight : "auto" }}
                        />) :
                    (ingredientElement)
                    }
                </ul>
                <h2>Procedure</h2>
                <ol onClick={() => setProcedureEditing(true)} 
                    ref={procedureOlRef}
                    style={{ height: olHeight ? olHeight : "auto" }}>
                    {procedureEditing ?
                    (<textarea
                        ref={procedureTextRef}
                        value={procedureSession} 
                        onChange={(e) => {setProcedureSession(e.target.value); handleProcedureChange(e)}} 
                        onBlur={() => setProcedureEditing(false)} 
                        autoFocus
                        style={{ height: olHeight ? olHeight : "auto" }} />) :
                    (procedureElement)
                    }
                </ol>
            </section>
        </main>
    )
}