import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/Login.css";

let TELEGRAM_IT_SUPPORT_LINK = "https://t.me/ruppitcenter";

/** Login page */
function Login(){

    //Holds the value from user inputs
    let [email, setEmail ] = useState("");
    let [password, setPassword] = useState("");

    
    let [errorMessage, setErrorMessage] = useState(""); //store error messages

    let navigate = useNavigate();

    let handleLogin = async (event) => { //This method starts its operation when user login
        event.preventDefault();

        setErrorMessage("");

    try {
        await signInWithEmailAndPassword(auth, email, password);

        if (email.endsWith("@rupp.edu.kh")){
            navigate("/student/home");
        } else if (email.endsWith("@adminrupp.edu.kh")){
            navigate("/admin/home");
        } else {
            setErrorMessage("This is an invalid email")
        }

    }   catch(error){
            console.log(error);
            setErrorMessage("Incorrect email or passwords. Please check agian");
        }
    };

    return (
        <div className="login-page-background">
            <div className="login-card">
                <h1 className="login-title"> Royal University of Phnom Penh</h1>

                <form onSubmit={handleLogin}>
    
                    <div className="mb-3">
                        <input type="email" className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    

                    <div className="mb-3">
                        <input type="password" className="form-control " placeholder="Passwords" value={password} onChange={(e) => setPassword(e.target.value)}  required/>

                    </div>

                    {errorMessage && ( <p className="text-danger" style={{fontSize: "14px"}}>{errorMessage}</p>)}

                    <button type="submit" className="btn btn-danger w-100 login-button"> Login </button>
                </form>

                <p className="signup-text"> <a href={TELEGRAM_IT_SUPPORT_LINK} target="_blank" rel="noreferrer"> Don't have an account?</a> </p>
            </div>
        
        </div>

    );
}
export default Login;















