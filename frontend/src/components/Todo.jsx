import { useEffect, useState } from "react";

const Todo = ({ t }) => {

    const { title, description, createdAt, done, _id } = t;
    const [completed, setcompleted] = useState(done);
    async function likeApiHandler(_id) {
        try {
            console.log("calling api")
            await fetch("http://localhost:4000/api/v1/markTodoAsDone", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id: _id })
            });
            console.log("Successfully completed todo")
        } catch (error) {
            console.log(error);
        }
    }

    async function completeHandler(_id) {
        await likeApiHandler(_id);
        setcompleted(true);
    }

    return (
        <div>
            <h1>{title}</h1>
            <p>{description}</p>
            <p>{new Date(createdAt).toLocaleString()}</p>
            <button onClick={() => { completeHandler(_id) }}><p>{completed ? "done" : "pending"}</p></button>
        </div>
    )
}

export default Todo