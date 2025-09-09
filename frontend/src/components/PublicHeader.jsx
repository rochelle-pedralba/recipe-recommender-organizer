import meal from "/assets/meal.png"

export default function PublicHeader() {

    return (
        <header className="public-header">
            <img src={meal} />
            <h1>Lifer</h1>
        </header>
    )
}