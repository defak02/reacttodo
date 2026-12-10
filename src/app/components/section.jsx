export default function home() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex justify-center items-center flex-col">
      <div className="flex flex-col">
        <input
          value={text}
          className="border border-black p-2"
          onChange={(event) => {
            settext(event.target.value);
          }}
          placeholder="Add Todo list"
          type="text"
        />
        <button className="bg-green-100 w-20" onClick={addtodo}>
          Add
        </button>
        <button className="bg-red-100 w-20" onClick={delall}>
          Delete All{" "}
        </button>

        {todo.map((todo) => {
          return (
            <div className=" border border-black">
              <div className="" key={todo.id}>
                {todo.name}
              </div>
            </div>
          );
        })}
        <div>to do list : {todo.length} </div>
      </div>
    </div>
  );
}
