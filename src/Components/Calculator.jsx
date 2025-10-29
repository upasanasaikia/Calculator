import React from "react";
import { Delete, Divide } from "lucide-react";
import { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  //Function to handle button click
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  //Clear the input
  const clearInput = () => {
    setInput("");
  };

  //Delete the last character
  const deleteLast = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  //Calculate result
  const calculate = () => {
    try {
      if (input.trim() === "") return;
      const result = Function(`"use strict"; return(${input})`)();
      setInput(result.toString());
    } catch (error) {
      setInput("ERROR");
      console.log(error.message);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center  ">
        <div className=" bg-black rounded-4xl flex flex-col w-fit text-center align-middle p-4 text-4xl ">
          <h1 className="text-neutral-800 bg-amber-50 rounded-4xl p-6 h-30">
            {input || "0"}
          </h1>
          <div className="grid grid-cols-4 mt-4 gap-4 font-bold">
            {/*Button*/}

            <button
              onClick={clearInput}
              className="bg-amber-300 rounded-full p-4 hover:bg-cyan-700 "
            >
              AC
            </button>
            <button
              onClick={() => handleClick("(")}
              className="bg-gray-600 rounded-full p-4 hover:bg-amber-500"
            >
              (
            </button>
            <button
              onClick={() => handleClick(")")}
              className="bg-gray-600 rounded-full p-4 hover:bg-amber-500"
            >
              )
            </button>
            <button
              onClick={() => handleClick("/")}
              className="bg-gray-600 rounded-full p-4 hover:bg-amber-500"
            >
              <Divide />
            </button>

            {/*Numbers and operator buttons*/}

            {[7, 8, 9, "*", 4, 5, 6, "-", 1, 2, 3, "+", 0, ".", "%"].map(
              (item, index) => (
                <button
                  key={index}
                  onClick={() => handleClick(item.toString())}
                  className="bg-gray-600 rounded-full p-4 hover:bg-amber-500"
                >
                  {item}
                </button>
              )
            )}

            {/*Delete Button*/}
            <button
              onClick={deleteLast}
              className="bg-gray-600 rounded-full align-middle p-4 hover:bg-amber-500"
            >
              <Delete />
            </button>

            {/*Equal*/}
            <button
              onClick={calculate}
              className="bg-blue-600 rounded-full p-1 hover:bg-amber-500"
            >
              =
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calculator;
