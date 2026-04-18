import React, { useState } from "react";
import { MdDelete } from "react-icons/md";

const Todo = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);

  const handleClick = () => {
    let dataValues = [...data, search];
    setData(dataValues);
    setSearch("");
  };

  const iconDelete = (index) => {
    let filterData = data.filter((ele, id) => {
      return id != index;
    });
    setData(filterData);
  };

  return (
    <div>
      <div className="w-[500px] mx-auto m-5 bg-blue-400 rounded-lg p-4">
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          className="bg-white text-md py-2 px-4 rounded-lg w-[350px]"
          type="text"
          placeholder="add-todo"
        />
        <button
          onClick={handleClick}
          className="ml-3 bg-yellow-500 text-white py-2 px-4 rounded-lg cursor-pointer text-md"
        >
          Add Task
        </button>
        <div className="mx-3 my-4">
          {data.map((item, index) => (
            <div className="flex justify-between items-center">
              <p className="text-xl text-white font-semibold p-2">{item}</p>
              <MdDelete
                onClick={() => iconDelete(index)}
                id="deleteIcon"
                className="text-2xl cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;
