import React, { useReducer } from "react";
import { useEffect } from "react";

const statoIniziale = {
  todos: [],
  testo: "",
  errore: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "cambiaTesto":
      return { ...state, testo: action.payload, errore: "" };

    case "aggiungi":
      if (!state.testo.trim()) {
        return { ...state, errore: "Non valido" };
      }

      const newID =
        state.todos.length > 0 ? state.todos[state.todos.length - 1].id + 1 : 1;

      const nuovoTodo = {
        id: newID,
        testo: state.testo,
      };
      return {
        ...state,
        todos: [...state.todos, nuovoTodo],
        testo: "",
      };
    case "sbarra":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.id
            ? { ...todo, completato: !todo.completato }
            : todo
        ),
      };

    case "eliminaTodo":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.id),
      };

    case "reset":
      return statoIniziale;

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, statoIniziale, (iniziale) => {
    const salvati = localStorage.getItem("todos");
    return salvati ? { ...iniziale, todos: JSON.parse(salvati) } : iniziale;
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  return (
    <div className="container">
      <h1>Cose da fare 📝</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: "aggiungi" });
        }}
      >
        <div className="cont-input">
          <input
            type="text"
            placeholder="Cosa vuoi fare?"
            value={state.testo}
            onChange={(e) =>
              dispatch({ type: "cambiaTesto", payload: e.target.value })
            }
          />
          <button className="invia" type="submit">
            Invia
          </button>
        </div>
      </form>
      <ul>
        {state.todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => dispatch({ type: "sbarra", id: todo.id })}
              className={`todo-text ${todo.completato ? "completed" : ""}`}
            >
              {todo.testo}
            </span>
            <button
              className="elimina"
              onClick={() => dispatch({ type: "eliminaTodo", id: todo.id })}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
      {state.errore && <p>{state.errore}</p>}
      <div className="cont-reset">
        <button className="reset" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </div>
    </div>
  );
}
export default App;
