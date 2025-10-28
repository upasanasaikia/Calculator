import { Delete } from "lucide-react";
import { useState } from "react";

const Calculator = () => {
  const [input, setInput] =useState("");

  const handleClick = () => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0,-1));
  };

  const handleEqual = () => {
    try {
      const result = eval(input.replace("%", "/100"));
      setInput()
    }
  }
  return (
    <>
      <div className="flex flex-col items-center  ">
        <h1 className="text-black text-center font-bold text-4xl p-5">
          CALCULATOR
        </h1>
        <div className=" bg-black rounded-4xl flex flex-col w-fit text-center align-middle p-4 text-4xl ">
          <h1 className="text-neutral-800 bg-amber-50 rounded-4xl p-6 h-30">
            {" "}
          </h1>
          <div className="grid grid-cols-4 mt-4 gap-4 font-bold">
            <button className="bg-amber-300 rounded-full p-4 hover:bg-cyan-700 ">
              AC
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              ()
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              %
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              /
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              7
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              8
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              9
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              *
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              4
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              5
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              6
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              -
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              1
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              2
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              3
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              +
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              0
            </button>
            <button className="bg-gray-600 rounded-full p-4 hover:bg-amber-500">
              .
            </button>
            <button className="bg-gray-600 rounded-full align-middle p-4 hover:bg-amber-500">
              <Delete />
            </button>
            <button className="bg-blue-600 rounded-full p-1 hover:bg-amber-500">
              =
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calculator;
