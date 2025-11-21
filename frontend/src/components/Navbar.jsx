import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Navbar = ({ setTodos }) => {
    const [showForm, setShowForm] = useState(false);
    const [data, setData] = useState({
        title: "",
        description: "",
    })
    function changeHandler(event) {
        setData((prev) => {
            return ({
                ...prev,
                [event.target.name]: event.target.value
            });
        })
    }
    async function postNewTodo() {
        setShowForm(false);
        try {
            console.log("Todo updated in the Database");
            await fetch("http://localhost:4000/api/v1/addTodo", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: data.title,
                    description: data.description
                })
            });
            console.log("calling api");
        } catch (error) {
            console.log("Couldn't update Todo in the Database");
        }
        setTodos(prev => [...prev, data]);
        toast.success("TODO ADDED SUCCESSFULLY");
        setData({
            title: "",
            description: "",
        });
    }



    return (
        <div>
            <div>THIS IS THE NAVBAR</div>
            <p onClick={() => { setShowForm(true) }}>ADD NEW TODO</p>
            {
                showForm &&
                <div>
                    <label>
                        <p>Enter Title</p>
                        <input
                            placeholder='Title'
                            type='text'
                            name='title'
                            onChange={changeHandler}
                            value={data.title}
                        ></input>
                    </label>

                    <label>
                        <p>Enter Description</p>
                        <input
                            placeholder='Description'
                            type='text'
                            name='description'
                            onChange={changeHandler}
                            value={data.description}
                        ></input>
                    </label>
                    <button onClick={postNewTodo}>ADD NEW TODO</button>
                </div>
            }
        </div>
    )
}

export default Navbar