
"use client";
import { useState } from "react";

export default function Home() {
  const [todo, setTodo] = useState([]);
  const [text, settext] = useState("");
  const [active, setactive] = useState("All");

  const addtodo = () => {
    if (text.trim() !== "") {
      setTodo([
        {
          id: Date.now(),
          name: text,
          isComplete: false,
        },
        ...todo,
      ]);
      settext("");
    }
  };

  const delone = (id) => {
    const saveTodo = todo.filter((todo) => {
      return todo.id !== id;
    });

    setTodo(saveTodo);
  };

  const filter = (checked, id) => {
    const updatedTodo = todo.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isComplete: checked,
        };
      }

      return item;
    });

    setTodo(updatedTodo);
  };

  const delall = () => {
    setTodo([]);
  };

  
  const filteredTodo = todo.filter((item) => {
    if (active === "Active") {
      return !item.isComplete;
    }

    if (active === "Completed") {
      return item.isComplete;
    }

    return true;
  });

  return (
    <div className="min-h-screen w-full bg-white text-black flex justify-center items-center flex-col">
      <div className="flex flex-col">

        <div>
          <input
            value={text}
            className="border border-black p-2"
            onChange={(event) => {
              settext(event.target.value);
            }}
            placeholder="Add Todo list"
            type="text"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                addtodo();
              }
            }}
          />

          <button className="bg-green-100 w-20" onClick={addtodo}>
            Add
          </button>
        </div>

    
        <div className="flex justify-between">
          <div className="flex gap-2">
            <button onClick={() => setactive("All")}>
              All
            </button>

            <button onClick={() => setactive("Active")}>
              Active
            </button>

            <button onClick={() => setactive("Completed")}>
              Completed
            </button>
          </div>

          {filteredTodo.length}
        </div>

        
        {filteredTodo.map((item) => {
          return (
            <div
              className="border border-black flex gap-3 justify-between p-3"
              key={item.id}
            >
              <div className="flex gap-2">
                <input
                  checked={item.isComplete}
                  onChange={(event) => {
                    filter(event.target.checked, item.id);
                  }}
                  type="checkbox"
                />

                <span className={item.isComplete ? "line-through text-gray-400" : ""}>
                  {item.name}
                </span>
              </div>

              <button
                onClick={() => delone(item.id)}
                className="border border-gray rounded-full"
              >
                X
              </button>
            </div>
          );
        })}

        <button className="bg-red-100 w-20" onClick={delall}>
          Delete All
        </button>

      </div>
    </div>
  );
}
