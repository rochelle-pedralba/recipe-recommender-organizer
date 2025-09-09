import sidebarSrc from "/assets/sidebar.png"
import createRecipeSrc from "/assets/create-recipe.png"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

export default function Sidebar(props) {

    const navigate = useNavigate()
    const [collapsed, setCollapsed] = useState(false);

    function navigateCreateRecipe() {
        navigate("/dashboard/create-recipe")
    }

    return(
        <main className={`sidebar ${collapsed ? "collapsed": ""}`}>
            <div className="sidebar-toggle-section">
                <button onClick={() => setCollapsed(!collapsed)}>
                    <img src={sidebarSrc}/>
                </button>
            </div>

            <div className="create-recipe-container">
                <button onClick={navigateCreateRecipe} className="sidebar-create-recipe">
                    <img src={createRecipeSrc} />
                    {collapsed ? null : <p className="create-recipe-label">Create recipe</p>}
                </button>
            </div>

            {collapsed ? null :<>
                <h1>Recipes</h1>
                <ul>
                    {props.recipeElement}
                </ul>
            </>}
        </main>
    )
}