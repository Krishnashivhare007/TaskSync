import {createContext, useContext} from "react"

export const TodoContext = createContext({
    todos: [//ye default value(properties) h 
        {
            id: 1,
            todo: " Todo msg",
            completed: false,
        }
    ],
    addTodo: (todo) => {},//ye default function(method) h or me iska implementation baad m krna h App.jsx m
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})


export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider