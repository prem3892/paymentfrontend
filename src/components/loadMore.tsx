"use client";
import React, { memo, useEffect, useMemo, useState } from "react";

function LoadMore({ arr }: { arr: number[] }) {
  const [data, setData] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const limit = 5;

  const indexData = useMemo(() => {
    return [...new Set(arr)].sort((a, b) => a - b);
  }, [arr]);

  useEffect(() => {
    const nextData = indexData.slice(index, index + limit);
    setData((prev) => [...prev, ...nextData]);
  }, [index, indexData]);

  return (
    <div>
      <center>
        loadMore
        <br />
        <div>
          <ul>
            {data.map((res, i) => (
              <li key={i}>{res}</li>
            ))}
          </ul>
        </div>
        <button
          onClick={() => setIndex((prev) => prev + limit)}
          id="btn"
          className="bg-green-600 rounded-sm p-1 cursor-pointer capitalize"
        >
          load more
        </button>
      </center>
    </div>
  );
}

export default memo(LoadMore);

// "use client";
// import React, { memo, useEffect, useMemo, useState } from "react";

// function LoadMore({ arr }: { arr: number[] }) {
//   const [data, setData] = useState<number[]>([]);
//   const [index, setIndex] = useState(0);
//   const limit = 5;

//   // Prepare unique + sorted data once
//   const sortedUniqueData = useMemo(() => {
//     return [...new Set(arr)].sort((a, b) => a - b);
//   }, [arr]);

//   useEffect(() => {
//     const nextData = sortedUniqueData.slice(index, index + limit);

//     setData((prev) => [...prev, ...nextData]);
//   }, [index, sortedUniqueData]);

//   return (
//     <div className="text-center">
//       <h2>Load More</h2>

//       <ul>
//         {data.map((res, i) => (
//           <li key={i}>{res}</li>
//         ))}
//       </ul>

//       <button
//         onClick={() => setIndex((prev) => prev + limit)}
//         disabled={index >= sortedUniqueData.length}
//         className="bg-green-600 text-white rounded-sm px-3 py-1 cursor-pointer capitalize disabled:opacity-50"
//       >
//         load more
//       </button>
//     </div>
//   );
// }

// export default memo(LoadMore);
