import { useEffect, useState } from 'react'
import Todo from './Todo';
import Loading from './Loading';
import Navbar from './Navbar';

const Todos = () => {
    const [loading, setLoading] = useState(false);
    const [todos, setTodos] = useState([]);
    async function fetchTodo() {
        setLoading(true);
        try {
            console.log("calling api");
            const response = await fetch("http://localhost:4000/api/v1/seeAllTodos");
            const output = await response.json();
            setTodos(output.allTodos);
        } catch (error) {
            console.log(error);
            setTodos([]);
        }
        setLoading(false);
    }
    useEffect(() => { fetchTodo() }, [])
    if (loading) return (
        <div>
            <Navbar setTodos={setTodos}></Navbar>
            <Loading></Loading>
        </div>
    )
    return (
        <div>
            <Navbar setTodos={setTodos}></Navbar>
            <br></br>
            <br></br>
            <br></br>
            {
                todos.map((t, index) => {
                    return (
                        <div>
                            <Todo key={index} t={t} ></Todo>
                            <br></br>
                            <br></br>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Todos;