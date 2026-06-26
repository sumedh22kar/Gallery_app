import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getdata = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(response.data);
  };

  useEffect(() => {
    getdata();
  }, [index]);

  let printUserData = (
    <div className="col-span-full flex items-center justify-center h-full">
      <h1 className="text-gray-400 text-xl font-semibold animate-pulse">
        Loading...
      </h1>
    </div>
  );

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => (
      <div
        key={idx}
        className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
      >
        <a href={elem.url} target="_blank" rel="noreferrer">
          <div className="h-40 overflow-hidden">
            <img
              src={elem.download_url}
              alt={elem.author}
              className="w-full h-full object-cover hover:scale-110 transition duration-500"
            />
          </div>

          <div className="p-3">
            <h2 className="text-center text-sm font-semibold truncate">
              {elem.author}
            </h2>
          </div>
        </a>
      </div>
    ));
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">

      {/* Header */}
      <header className="h-20 flex flex-col justify-center items-center border-b border-zinc-800">
        <h1 className="text-3xl font-bold">Image Gallery</h1>
        <p className="text-sm text-zinc-400">
          Page {index}
        </p>
      </header>

      {/* Gallery */}
      <main className="flex-1 p-5 overflow-hidden">
        <div className="grid h-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {printUserData}
        </div>
      </main>

      {/* Footer */}
      <footer className="h-20 border-t border-zinc-800 flex items-center justify-center gap-5">
        <button
          className="bg-amber-400 text-black px-6 py-2 rounded-lg font-semibold active:scale-95 hover:bg-amber-300 transition"
          onClick={() => {
            if (index > 1) {
              setUserData([]);
              setIndex(index - 1);
            }
          }}
        >
          Prev
        </button>

        <button
          className="bg-amber-400 text-black px-6 py-2 rounded-lg font-semibold active:scale-95 hover:bg-amber-300 transition"
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </footer>
    </div>
  );
};

export default App;