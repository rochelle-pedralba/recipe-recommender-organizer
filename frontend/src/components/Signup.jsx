import { Form, useNavigate } from "react-router-dom";
import { useState } from "react";
import { API_BASE_URL } from "../config/api";
import { useEffect } from "react";

export default function Signup() {

    const navigate = useNavigate()
    const [responseMessage, setResponseMessage] = useState("");
    const [showMessage, setShowMessage] = useState(false)
    const [passwordString, setPasswordString] = useState([])
    const [passwordStrength, setPasswordStrength] = useState(false)
    const [passwordMatch, setPasswordMatch] = useState(false)
    const [disable, setDisable] = useState(true)
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePassword = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });

        const regexChars = /^(?=.*[A-Z]).+$/
        const regexSymbols = /^(?=.*[!@#$%^&*]).+$/
        const regexDigits = /^(?=.*\d).+$/
        const regexLength = /^.{8,}$/
        const passwordMessages = []

        !regexChars.test(e.target.value) ? passwordMessages.push("* At least one lowercase and uppercase") : null
        !regexSymbols.test(e.target.value) ? passwordMessages.push("* At least one symbol") : null
        !regexDigits.test(e.target.value) ? passwordMessages.push("* At least one digit") : null
        !regexLength.test(e.target.value) ? passwordMessages.push("* At least 8 characters") : null

        setPasswordString(passwordMessages)
    }

    const handleRetypePassword = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        formData.password !== e.target.value ? setPasswordMatch(true) : setPasswordMatch(false)
    }

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    function navigateLogin() {
        navigate("/login")
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
        const response = await fetch(`${API_BASE_URL}/create-account`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setShowMessage(true)
        setResponseMessage(`Account created successfully`);
        }
        
        catch (error) {
        setShowMessage(true)
        setResponseMessage("Failed to create account. Please try again.");
        }
    };

    useEffect(() => {

        if (showMessage === true) {
            setTimeout(() => setShowMessage(false), 2000)
        }
    }, [showMessage])

    useEffect(() => {

        if(passwordString.length > 0) {
            setPasswordStrength(true)
        }

    }, [passwordString])

    let timeoutId
    useEffect(() => {

        clearTimeout(timeoutId)
        const regex = /^(?=.*[!@#$%^&*])(?=.*[A-Z])(?=.*[a-z]).{8,}$/

        if (regex.test(formData.password))
            setPasswordStrength(false)

        if (passwordStrength == true) {
            timeoutId = setTimeout(() => {
                setPasswordStrength(false)
            }, 2000)
        }

    }, [passwordString])
    
    useEffect(() => {

        const regex = /^(?=.*[!@#$%^&*])(?=.*[A-Z])(?=.*[a-z]).{8,}$/

        if(formData.password === formData.reenter && regex.test(formData.password))
        {
            setDisable(false)
        } else
            setDisable(true)
            
    }, [passwordMatch])

    return(
        <main className="signup-container">
            {showMessage && <p className="signup-message" >{responseMessage}</p>}
            <form onSubmit={handleSubmit} className="signup-form">
                <h1>Sign up</h1>

                <div className="subcontainer">
                    <label>Username:</label>
                    <input 
                        type="text"
                        name="username"
                        placeholder="e.g. ciel-1120"
                        onChange={handleChange}
                        required
                    />
                </div >

                <div className="subcontainer">
                    <label>Email:</label>
                    <input 
                        type="email"
                        name="email"
                        placeholder="e.g. ciel@company.com"
                        onChange={handleChange}
                        required
                    />
                </div >

                <div className="subcontainer">
                    <label>Password:</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        onChange={handlePassword}
                        required
                    />
                </div>

                {passwordStrength ?
                <div className="password-hint">
                    <label>Password should include:</label>
                    <ul>
                        {passwordString.map((message, index) => <p key={index}>{message}</p>)}
                    </ul>
                </div> : null}
                    
                <div className="subcontainer">
                    <label>Re-enter Password:</label>
                    <input 
                    id="reenter-password"
                    type="password" 
                    name="reenter"
                    onChange={handleRetypePassword}
                    required
                    />
                </div>

                {passwordMatch ? 
                <div className="retype-hint">
                    <label>* Passwords should match</label>
                </div> : null}

                <button type="submit" id="submit-button" disabled={disable}>Sign up</button>
                <p>Already have an account? <button onClick={navigateLogin}>Log in</button></p>
            </form>
        </main>
    )
}