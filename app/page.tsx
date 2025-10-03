"use client";
import React from "react";

interface Task {
  text: string;
  completed: boolean;
}

export default function Home() {
  const [task, setTask] = React.useState("");
  const [list, setList] = React.useState<Task[]>([]); // Empty initial list

  function deleteTask(indexToDelete: number) {
    setList(list.filter((_, index) => index !== indexToDelete));
  }

  function completedTask(indexToComplete: number) {
    setList(
      list.map((item, index) =>
        index === indexToComplete
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  return (
    <>
      <h2 className="text-3xl sm:text-4xl text-center p-6 font-bold text-slate-100">
        Todo List
      </h2>

      <div className="flex justify-center items-center w-full px-4">
        <div className="w-full max-w-lg">
          {/* Input Section */}
          <div className="mb-4 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              id="input"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="flex-1 bg-slate-600 outline-none text-slate-100 p-2 border border-slate-500 rounded shadow-sm focus:ring-2 focus:ring-amber-400"
              placeholder="Enter a task"
            />
            <button
              onClick={() => {
                if (task.trim() !== "")
                  setList([...list, { text: task, completed: false }]);
                setTask("");
              }}
              className="bg-amber-400 font-bold text-white px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors duration-200"
            >
              Add
            </button>
          </div>

          {/* Todo List */}
          <div className="flex flex-col gap-2">
            {list.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col sm:flex-row items-start sm:items-center p-3 rounded-lg gap-2 bg-slate-700 hover:bg-slate-600 transition-colors duration-200 ${
                  item.completed ? "opacity-70" : ""
                }`}
              >
                <p
                  className={`flex-1 break-words text-left w-full sm:w-auto ${
                    item.completed
                      ? "line-through text-green-400"
                      : "text-slate-100"
                  } transition-all duration-200`}
                >
                  {item.text}
                </p>

                <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                  <button
                    className={`px-3 py-1 rounded-lg font-bold border border-cyan-200 whitespace-nowrap ${
                      item.completed
                        ? "bg-gray-500 text-white hover:bg-gray-600"
                        : "bg-slate-400 text-white hover:bg-slate-500"
                    } transition-colors duration-200`}
                    onClick={() => completedTask(index)}
                  >
                    {item.completed ? "Undo" : "Completed"}
                  </button>

                  <button
                    className="px-3 py-1 bg-red-500 rounded-lg font-bold text-white hover:bg-red-600 transition-colors duration-200 whitespace-nowrap"
                    onClick={() => deleteTask(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
