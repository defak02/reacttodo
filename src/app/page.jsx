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
    <div className="min-h-screen w-full bg-[#EAF0EB] text-black flex justify-center items-center flex-col">
      <div className="flex flex-col bg-white gap-10 p-10 rounded-3xl ">
        <h1 className="text-4xl text-[#213D35] font-black"> 📝 My Task</h1>

        <div className="bg-[#F4F8F5] border border-[#DCE9E2] w-150 flex justify-between p-5 rounded-2xl gap-2">
          <input
            value={text}
            className="bg-[#FFFFFF] p-2 w-100 rounded-xl h-15"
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

          <button
            className="bg-[#236B53] text-white  text-2xl w-35 rounded-xl hover:bg-green-900"
            onClick={addtodo}
          >
            + Add Task
          </button>
        </div>
        <div>
          <h1 className="text-[#7A8881] flex justify-end font-bold">
            {" "}
            ↩ Enter to add a task
          </h1>
        </div>

        <div className="flex justify-between border-b border-[#DCE9E2] pb-2">
          <div className="flex gap-2">
            <button
              className="text-[#7B8680] hover:text-black hover:border-b border-black"
              onClick={() => setactive("All")}
            >
              All
            </button>

            <button
              className="text-[#7B8680] hover:text-black hover:border-b border-black"
              onClick={() => setactive("Active")}
            >
              Active
            </button>

            <button
              className="text-[#7B8680] hover:text-black hover:border-b border-black "
              onClick={() => setactive("Completed")}
            >
              Completed
            </button>
          </div>

          {filteredTodo.length}
        </div>

        <div className=" flex flex-col   ">
          {todo.length === 0 ? (
            <div className="text-center p-5">
              <h1 className="text-5xl">✅</h1>
              <h2 className="text-[#304C3E] text-xl">
                Your todo list starts here
              </h2>
              <p className="text-[#7A8881]">Add your first task above.</p>
            </div>
          ) : (
            filteredTodo.map((item) => {
              return (
                <div
                  className="shadow-[0_3px_0_#e5e7eb] border border-gray-200 flex gap-3 justify-between p-3"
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

                    <span
                      className={
                        item.isComplete ? "line-through text-gray-400" : ""
                      }
                    >
                      {item.name}
                    </span>
                  </div>

                  <button
                    onClick={() => delone(item.id)}
                    className=" w-5 rounded-full hover:bg-green-900"
                  >
                    X
                  </button>
                </div>
              );
            })
          )}
        </div>
        <button
          className="bg-red-100 w-22 p-2 rounded-2xl flex "
          onClick={delall}
        >
          Delete All
        </button>
      </div>
    </div>
  );
}
