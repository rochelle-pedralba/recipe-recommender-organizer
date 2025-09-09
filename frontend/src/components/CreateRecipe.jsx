import { API_BASE_URL } from "../config/api";
import {useEffect, useState} from "react"
import { useNavigate } from "react-router-dom";
import { useRef } from "react"
import AiRecipe from "./AiRecipe";
import axios from "axios"

export default function CreateRecipe() {

    const [titleEditing, setTitleEditing] = useState(false);
    const [ingredientEditing, setIngredientEditing] = useState(false);
    const [procedureEditing, setProcedureEditing] = useState(false);
    const [loadingAiRecipe, setLoadingAiRecipe] = useState(false)

    const [error, setError] = useState("");
    const [aiRecipeStatus, setaiRecipeStatus] = useState("Generating recipe...")

    const ingredientTextRef = useRef(null);
    const ingredientUlRef = useRef(null);
    const [ulHeight, setUlHeight] = useState(0);

    const procedureTextRef = useRef(null);
    const procedureOlRef = useRef(null);
    const [olHeight, setOlHeight] = useState(0);
    const [generateAi, setGenerateAi] = useState(false)

    const navigate = useNavigate()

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
        sessionStorage.getItem("title") || "e.g. Carbonara"
    )

    const [ingredientSession, setIngredientSession] = useState(
        sessionStorage.getItem("ingredient") || "e.g. Rice"
    );

    const [procedureSession, setProcedureSession] = useState(
        sessionStorage.getItem("procedure") || "e.g. Boil the chicken for 15 minutes"
    );

    const [generatedRecipeSession, setGeneratedRecipeSession] = useState(
        sessionStorage.getItem("generatedRecipe") || null
    )

    useEffect(() => {
        sessionStorage.setItem("title", titleSession);
    }, [titleSession]);

    useEffect(() => {
        sessionStorage.setItem("ingredient", ingredientSession);
    }, [ingredientSession]);

    useEffect(() => {
        sessionStorage.setItem("procedure", procedureSession);
    }, [procedureSession]);

    useEffect(() => {
        sessionStorage.setItem("generatedRecipe", generatedRecipeSession)
    }, [generatedRecipeSession])

    useEffect(() => {
        if (generatedRecipeSession === null || generatedRecipeSession === "" || generatedRecipeSession === "null")
            setGenerateAi(false)
        else
            setGenerateAi(true)
    }, [generatedRecipeSession]);


    async function getRecipe(listIngredients, procedure) {
        try {
            const response = await fetch('http://localhost:3001/recipe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ingredients: listIngredients, procedure: procedure }),
            });

            if (!response.ok) {
            const text = await response.text();
            throw new Error(`Server error: ${text}`);
            }

            const data = await response.json();
            setLoadingAiRecipe(false)
            setGeneratedRecipeSession(data.recipe);
            
        } catch (err) {
            console.error('Fetch error:', err);
        }
    }

    const createRecipe = async () => {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/create-recipe`,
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
            setaiRecipeStatus("Error generating recipe")
            console.error("Error fetching recipes:", error);
        }
    };

    const generateRecipe = () => {       
        const ingredientList = ingredientSession.split("\n")
        const procedureList = procedureSession.split("\n")

        if (ingredientList.length < 4 || procedureList.length < 1) {
            setError("Please add at least four ingredients and one procedure for more accurate recommendation");
            setTimeout(() => {
            setError("");
            }, 2000);
        } else {
            setGenerateAi(false)
            setLoadingAiRecipe(true)
            getRecipe(ingredientList, procedureList)
        }
        };


    const ingredientElement = ingredientSession
        .split("\n")
        .map((ingredient, index) => ingredient === "" ? <br/> : <li key={index}>{ingredient}</li>)

    const procedureElement = procedureSession
        .split("\n")
        .map((recipeProcedure, index) => recipeProcedure === "" ? <br/> : <li key={index}>{recipeProcedure}</li>)

    function saveRecipe() {
        createRecipe()
    }

    function clearRecipe() {
        setTitleSession("")
        setIngredientSession("")
        setProcedureSession("")

        setUlHeight("auto")
        setOlHeight("auto")
    }

    function deleteGeneratedRecipe() {
        setGeneratedRecipeSession("")
    }

    return(
        <main className="recipe-container-view">

            <div className="button-container">
                <button
                onClick={generateRecipe}
                className="generate-ai-button">Generate Recipe with AI</button>
                {error && (
                <div className="generate-ai-error">
                    {error}
                </div>
                )}
                <div>
                    <button onClick={saveRecipe} className="save-recipe">Save Recipe</button>
                    <button onClick={clearRecipe} className="clear-recipe">Clear Recipe</button>
                </div>
            </div>

            <section>
                {titleEditing ?
                (<input
                    type="text"
                    value={titleSession} 
                    onChange={(e) => setTitleSession(e.target.value)} 
                    onBlur={() => setTitleEditing(false)}
                    autoFocus />) :
                (
                <div onClick={() => setTitleEditing(true)}>
                    <br/>
                    <h1>{titleSession}
                </h1>
                </div>)}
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
            {loadingAiRecipe ? <h1 className="generating-recipe">{aiRecipeStatus}</h1> : null}
            {generateAi ?
            <AiRecipe recipe={generatedRecipeSession} deleteRecipe={deleteGeneratedRecipe}/> : null}
        </main>
    )
}