import React from "react";
import { useState } from "react";

const Todolist = () => {
  const [initial, setInitial] = useState("");
  const [data, setData] = useState([]);

  const getInput = (event) => {
    //console.log(event.target.value);
    setInitial(event.target.value);
  };

  const getDate = () => {
    // console.log(initial);
    let store = [...data, initial];
    // setData(initial);
    setData(store);
    setInitial("");
  };
  const deleteTask = (index) => {
    let filterData = data.filter((curElem, id) => id !== index);
    setData(filterData);
  };

  console.log(data);

  return (
    <>
      <div className="container text-center text-bold">
        <div className="inputTask">
          <input
            type="text"
            placeholder="Enter your Task"
            value={initial}
            onChange={getInput}
          />
          <button onClick={getDate}>Add</button>
        </div>
        {data.map((curVal, index) => {
          return (
            <>
              <div className="taskData">
                <p>{curVal}</p>
                <i
                  id="deleteIcon"
                  onClick={() => deleteTask(index)}
                  class="bi bi-trash"
                ></i>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
};

export default Todolist;
