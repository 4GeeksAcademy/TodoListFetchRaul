import React, { useState, useEffect } from "react";

const Todolist = () => {
    const [inputValue, setInputValue] = useState("");
    const [list, setList] = useState([]);
    const userName = "raul";
    const baseUrl = "https://playground.4geeks.com/todo";

    const getTasks = () => {                         //Cargamos las tareas con GET (API)
        fetch(`${baseUrl}/users/${userName}`)
            .then(resp => {
                if (resp.status === 404) {           //Si el usuario no existe, lo creamos
                    createUser();
                }
                return resp.json();
            })
            .then(data => {
                if (data.todos) setList(data.todos);
            })
            .catch(error => console.log(error));
    };

    const createUser = () => {                        //Creo el usuario sino existe
        fetch(`${baseUrl}/users/${userName}`, { method: "POST" })
            .then(() => getTasks())                   // Llamamos a la función con ()
            .catch(error => console.log(error));
    };

    useEffect(() => {
        getTasks();
    }, []);

    const addTask = (e) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            const newTask = { label: inputValue, is_done: false };

            fetch(`${baseUrl}/todos/${userName}`, {
                method: "POST",
                body: JSON.stringify(newTask),
                headers: { "Content-Type": "application/json" }
            })
                .then(resp => {
                    if (resp.ok) return resp.json();
                })
                .then(() => {
                    setInputValue("");
                    getTasks();                      // Refrescamos la lista desde el servidor
                })
                .catch(error => console.log(error));
        }
    };

    const deleteTodo = (todoId) => {
        fetch(`${baseUrl}/todos/${todoId}`, {
            method: "DELETE"
        })
            .then(resp => {
                if (resp.ok) getTasks();            // Refrescamos la lista
            })
            .catch(error => console.log(error));
    };

    const clearAll = () => {
        fetch(`${baseUrl}/users/${userName}`, {
            method: "DELETE"
        })
        .then(resp => {
            if (resp.ok) {
                setList([]);
                createUser(); // Re-creamos el usuario para que la lista quede vacía y lista
            }
        })
        .catch(error => console.log(error));
    };

    return (
        <div className="container-fluid d-flex flex-column align-items-center mt-5">
            <h1>TodoList + API</h1>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={addTask}
                placeholder="¿Qué hay que hacer?"
            />

            <ul className="list-group w-50 mt-3">
                {list.length === 0 ? (
                    <li className="list-group-item text-muted">No hay tareas, añadir tareas</li>
                ) : (
                    list.map((item) => (
                        <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center task-item">
                            {item.label}
                            <span
                                className="text-danger delete-icon"
                                style={{ cursor: "pointer" }}
                                onClick={() => deleteTodo(item.id)}
                            >
                                X
                            </span>
                        </li>
                    ))
                )}
            </ul>
            <div className="p-2 text-muted border-top bg-white w-50 d-flex justify-content-between">
                <span>{list.length} item{list.length !== 1 ? "s" : ""} left</span>
                <button className="btn btn-sm btn-outline-danger" onClick={clearAll}>Limpiar todo</button>
            </div>
        </div>
    );
};

export default Todolist;