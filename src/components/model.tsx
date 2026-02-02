"use client";
import React, { memo, useState } from "react";

function Model() {
  const [model, isModel] = useState(false);
  return (
    <div>
      <div className="fixed top-0 left-0 right-0 z-50 bg-red-300 p-4 flex justify-end">
        <button
          onClick={() => isModel(true)}
          className="bg-black text-white rounded-md px-4 py-2 cursor-pointer"
        >
          Open Modal
        </button>
      </div>

      {model && (
        <div
          onClick={() => isModel(false)}
          id="modal"
          className="fixed inset-0 bg-black/50 flex items-center justify-center"
        >
          <div
            className="relative w-2/4 h-4/6 bg-black rounded-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => isModel(false)}
              className="absolute top-3 right-3 bg-yellow-500 px-3 py-1 rounded cursor-pointer"
            >
              X
            </button>

            <h1 className="text-xl font-bold">Hello World</h1>
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(Model);
