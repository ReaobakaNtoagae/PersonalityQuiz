import { useState, useContext } from "react";
import { UserContext } from "./UserContext";

export default function UserForm() {
    const [inputName, setInputName] = useState("");
    const { setName } = useContext(UserContext);

    function handleSubmit(e) {
        e.preventDefault();

        setName(inputName);

        window.history.pushState({}, "", "/quiz");
        window.dispatchEvent(new PopStateEvent("popstate"));
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>

            <input
                type="text"
                id="name"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Enter your name"
            />

            <button type="submit">Start Quiz</button>
        </form>
    );
}