"use client";
import { addTransitionType, useState } from "react";

export default function Home() {
  const [todo, setTodo] = useState([]);
  const [text, settext] = useState("");
  const [active, setactive] = useState("");

  const addtodo = () => {
    if (text != "") {
      setTodo([
        {
          id: todo.length + 1,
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
      return todo.id != id;
    });
    setTodo(saveTodo);
  };

  const filter = (checked, id) => {
<<<<<<< HEAD
  const newtodo = todo.map((items) => {
    if(item.id === id){
      return {
        ...item,
        isComplete: checked,

      }
    }
  return item
  })
  setTodo(newtodo)
=======
    if ((checked = true)) {
    }
>>>>>>> origin/main
  };

  const delall = () => {
    setTodo([]);
  };

<<<<<<< HEAD
  const filteredTodo = todo.filter((item) => {
    if (active === "Active") {
      return !item.isComplete;
    }

    if (active === "Completed") {
      return item.isComplete;
    }

    return true;
  });







=======
>>>>>>> origin/main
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
<<<<<<< HEAD
                     <button onClick={() => setactive("All")}>
              All
            </button>

           <button onClick={() => setactive("Active")}>
              Active
            </button>
          <button onClick={() => setactive("Completed")}>
=======
            <button>All</button>
            <button>Active</button>
            <button
              onClick={() => {
                filter(todo.isComplete);
              }}
            >
>>>>>>> origin/main
              Completed
            </button>
          </div>
          {todo.length}
        </div>

        {todo.map((todo) => {
          return (
            <div
              className=" border border-black flex gap-3 justify-between p-3"
              key={todo.id}
            >
              <div className="" key={todo.id}>
                <input
                  onChange={(check) => {
                    console.log(check);
                    filter(check.target.checked, todo.id);
                    // setactive(check.target.value);
                  }}
                  type="checkbox"
                />
                {todo.name}
              </div>
              <button
                onClick={() => {
                  delone(todo.id);
                }}
                className="border border-gray rounded-full"
              >
                X
              </button>
            </div>
          );
        })}

        <button className="bg-red-100 w-20" onClick={delall}>
          Delete All{" "}
        </button>
      </div>
    </div>
  );
}
