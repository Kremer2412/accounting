import {useState} from "react";
import SignIn from "./SignIn.tsx";
import SingUp from "./SingUp.tsx";

const Guest = () => {

    const [isSignIn, setIsSignIn] = useState(true)

    return (
        <div>
            {isSignIn ? <SignIn/> : <SingUp/>}

            <button
                onClick={() => setIsSignIn(prevState => !prevState)}>
                Switch to {isSignIn ? 'Sign up' : 'Sign in'}
            </button>

        </div>
    );
};

export default Guest;