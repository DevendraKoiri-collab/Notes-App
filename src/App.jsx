import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      title,
      description,
    };

    setTask([...task, newTask]);

    setTitle("");
    setDescription("");
  };

  const deleteHandler = (index) => {
    const copyTask = [...task];
    copyTask.splice(index, 1);
    setTask(copyTask);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 border-b lg:border-b-0 lg:border-r border-gray-700">
        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-6 p-8"
        >
          <input
            required
            type="text"
            placeholder="Enter Notes Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full md:w-96 h-16 rounded-xl bg-gray-600 border border-gray-500 px-6 text-lg outline-none"
          />

          <textarea
            required
            placeholder="Write about notes..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full md:w-96 h-44 rounded-xl bg-gray-600 border border-gray-500 px-6 py-4 text-lg outline-none resize-none"
          />

          <button
            type="submit"
            className="w-full md:w-96 h-14 rounded-xl bg-blue-700 hover:bg-blue-800 duration-300"
          >
            Add Note
          </button>
        </form>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 p-8">
        <h1 className="text-5xl font-bold mb-8">Your Notes</h1>

        {task.length === 0 ? (
          <h2 className="text-gray-400 text-xl">
            No Notes Added Yet.
          </h2>
        ) : (
          <div className="flex flex-wrap gap-8">
            {task.map((elem, idx) => (
              <div
                key={idx}
                className="relative h-64 w-44 bg-cover bg-center rounded-xl shadow-xl hover:scale-105 hover:-rotate-2 transition-all duration-300"
                style={{
                  backgroundImage:
                    "url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')",
                }}
              >
                <div className="p-4">
                  <h2 className="text-xl font-bold text-black break-words">
                    {elem.title}
                  </h2>

                  <p className="mt-3 text-gray-700 text-sm break-words overflow-y-auto h-32">
                    {elem.description}
                  </p>
                </div>

                <button
                  onClick={() => deleteHandler(idx)}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-red-500 hover:bg-red-600 px-4 py-1 rounded-lg text-white transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;