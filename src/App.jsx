
import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=12`
      );

      setUserData(response.data);
    } catch (err) {
      setError("Unable to load images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-5 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div>
              <p className="text-sm text-amber-400 font-semibold uppercase tracking-wider">
                React Project
              </p>

              <h1 className="text-3xl md:text-4xl font-bold mt-1">
                Image Gallery
              </h1>

              <p className="text-slate-400 mt-2">
                Explore beautiful images from Picsum API
              </p>
            </div>

            <div className="bg-slate-800 px-5 py-3 rounded-xl">
              <p className="text-sm text-slate-400">Current Page</p>
              <p className="text-2xl font-bold text-amber-400">
                {index}
              </p>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-5 py-10">

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse"
              >
                <div className="h-56 bg-slate-300"></div>

                <div className="p-4">
                  <div className="h-5 bg-slate-300 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2 mt-3"></div>
                </div>
              </div>
            ))}

          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-20">

            <div className="bg-red-100 text-red-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl">
              !
            </div>

            <h2 className="text-xl font-bold text-slate-800 mt-5">
              Something went wrong
            </h2>

            <p className="text-slate-500 mt-2">
              {error}
            </p>

            <button
              onClick={getData}
              className="mt-5 bg-slate-900 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-slate-700 active:scale-95 transition"
            >
              Try Again
            </button>

          </div>
        )}

        {/* Gallery */}
        {!loading && !error && userData.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Latest Images
                </h2>

                <p className="text-slate-500 mt-1">
                  {userData.length} images found
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {userData.map((elem) => (
                <Card key={elem.id} elem={elem} />
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-12">

          <button
            disabled={index === 1 || loading}
            onClick={() => setIndex(index - 1)}
            className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold shadow-sm hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition"
          >
            ← Previous
          </button>

          <div className="bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold">
            Page {index}
          </div>

          <button
            disabled={loading}
            onClick={() => setIndex(index + 1)}
            className="px-5 py-2.5 rounded-lg bg-amber-400 text-slate-900 font-semibold shadow-sm hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition"
          >
            Next →
          </button>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-10">
        <div className="max-w-7xl mx-auto px-5 py-6 text-center">
          <p className="text-slate-500 text-sm">
            Built with React, Axios & Tailwind CSS
          </p>
        </div>
      </footer>

    </div>
  );
};

export default App;
