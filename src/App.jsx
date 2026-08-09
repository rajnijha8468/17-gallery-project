
import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`
      );

      setUserData(response.data);
      setError("");
    } catch (err) {
      setError("Something went wrong!");
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = (
    <h2 className="text-xl font-semibold">Loading...</h2>
  );

  if (error) {
    printUserData = (
      <h2 className="text-red-500 font-semibold">{error}</h2>
    );
  }

  if (userData.length > 0) {
    printUserData = userData.map((elem) => {
      return <Card key={elem.id} elem={elem} />;
    });
  }

  return (
    <div className="min-h-screen p-10 bg-gray-100">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {printUserData}
      </div>

      <div className="flex justify-center items-center gap-5 mt-8">

        <button
          disabled={index === 1}
          className="bg-amber-400 disabled:opacity-40 cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={() => {
            setIndex(index - 1);
            setUserData([]);
          }}
        >
          Prev
        </button>

        <h4 className="font-bold text-lg">
          Page {index}
        </h4>

        <button
          className="bg-amber-400 text-black cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
          onClick={() => {
            setIndex(index + 1);
            setUserData([]);
          }}
        >
          Next
        </button>

      </div>
    </div>
  );
};

export default App;
