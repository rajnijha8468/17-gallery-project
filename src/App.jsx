import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=12`,
        {
          timeout: 10000,
        }
      );

      setUserData(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load images. Please try again.");
      setUserData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* =========================
          HEADER
      ========================== */}

      <header className="bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

          <div className="min-h-[420px] flex items-center">

            <div className="w-full py-16">

              {/* Badge */}

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-slate-300 mb-6">

                <span className="w-2 h-2 rounded-full bg-amber-400"></span>

                React + Axios Project

              </div>


              {/* Heading */}

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">

                Explore Beautiful{" "}

                <span className="text-amber-400">
                  Images
                </span>

              </h1>


              {/* Description */}

              <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">

                A responsive image gallery powered by the Picsum API.
                Browse beautiful images, explore photographers and
                navigate through multiple pages.

              </p>


              {/* Stats */}

              <div className="flex flex-wrap gap-4 mt-8">

                <div className="px-5 py-4 rounded-xl bg-white/5 border border-white/10">

                  <p className="text-2xl font-bold text-white">
                    12
                  </p>

                  <p className="text-sm text-slate-400 mt-1">
                    Images / Page
                  </p>

                </div>


                <div className="px-5 py-4 rounded-xl bg-white/5 border border-white/10">

                  <p className="text-2xl font-bold text-white">
                    {index}
                  </p>

                  <p className="text-sm text-slate-400 mt-1">
                    Current Page
                  </p>

                </div>


                <div className="px-5 py-4 rounded-xl bg-white/5 border border-white/10">

                  <p className="text-2xl font-bold text-white">
                    API
                  </p>

                  <p className="text-sm text-slate-400 mt-1">
                    Live Data
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </header>


      {/* =========================
          MAIN
      ========================== */}

      <main className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12">


        {/* SECTION HEADER */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
              Gallery
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Latest Images
            </h2>

            {!loading && !error && (
              <p className="text-slate-500 mt-2">
                Discover {userData.length} beautiful images from
                different photographers.
              </p>
            )}

          </div>


          {/* Page */}

          <div className="self-start sm:self-auto">

            <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">

              <span className="text-sm text-slate-500">
                Page
              </span>

              <span className="font-bold text-slate-900">
                {index}
              </span>

            </div>

          </div>

        </div>


        {/* =========================
            LOADING
        ========================== */}

        {loading && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {[...Array(12)].map((_, i) => (

              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm"
              >

                <div className="h-56 bg-slate-200 animate-pulse"></div>

                <div className="p-5">

                  <div className="h-3 bg-slate-200 rounded w-24 animate-pulse"></div>

                  <div className="h-5 bg-slate-200 rounded w-3/4 mt-3 animate-pulse"></div>

                  <div className="h-4 bg-slate-100 rounded w-1/2 mt-3 animate-pulse"></div>

                </div>

              </div>

            ))}

          </div>

        )}


        {/* =========================
            ERROR
        ========================== */}

        {!loading && error && (

          <div className="min-h-[400px] flex items-center justify-center">

            <div className="text-center max-w-md">

              <div className="w-16 h-16 mx-auto rounded-full bg-red-100 text-red-500 flex items-center justify-center text-2xl font-bold">
                !
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mt-5">
                Something went wrong
              </h2>

              <p className="text-slate-500 mt-2">
                {error}
              </p>

              <button
                onClick={getData}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 active:scale-95 transition-all duration-200"
              >
                Try Again
                <span>↻</span>
              </button>

            </div>

          </div>

        )}


        {/* =========================
            GALLERY
        ========================== */}

        {!loading && !error && userData.length > 0 && (

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-6
            "
          >

            {userData.map((elem) => (

              <Card
                key={elem.id}
                elem={elem}
              />

            ))}

          </div>

        )}


        {/* =========================
            NO DATA
        ========================== */}

        {!loading && !error && userData.length === 0 && (

          <div className="text-center py-20">

            <h2 className="text-2xl font-bold text-slate-900">
              No images found
            </h2>

            <p className="text-slate-500 mt-2">
              There are no images available on this page.
            </p>

          </div>

        )}


        {/* =========================
            PAGINATION
        ========================== */}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">

          {/* Previous */}

          <button
            disabled={index === 1 || loading}
            onClick={() => setIndex((prev) => prev - 1)}
            className="
              w-full
              sm:w-auto
              inline-flex
              items-center
              justify-center
              gap-2
              px-6
              py-3
              rounded-xl
              bg-white
              border
              border-slate-200
              text-slate-700
              font-semibold
              shadow-sm
              hover:bg-slate-100
              disabled:opacity-40
              disabled:cursor-not-allowed
              active:scale-95
              transition-all
              duration-200
            "
          >

            <span>←</span>

            Previous

          </button>


          {/* Page */}

          <div className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold shadow-sm">

            Page {index}

          </div>


          {/* Next */}

          <button
            disabled={loading}
            onClick={() => setIndex((prev) => prev + 1)}
            className="
              w-full
              sm:w-auto
              inline-flex
              items-center
              justify-center
              gap-2
              px-6
              py-3
              rounded-xl
              bg-amber-400
              text-slate-950
              font-semibold
              shadow-sm
              hover:bg-amber-300
              disabled:opacity-40
              disabled:cursor-not-allowed
              active:scale-95
              transition-all
              duration-200
            "
          >

            Next

            <span>→</span>

          </button>

        </div>


        {/* =========================
            PROJECT INFO
        ========================== */}

        <div className="mt-16">

          <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              <div>

                <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider">
                  Built With
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  React • Axios • Tailwind CSS
                </h3>

                <p className="text-slate-400 mt-2 max-w-2xl">
                  This project demonstrates API integration,
                  reusable components, asynchronous JavaScript,
                  loading states, error handling and responsive UI.
                </p>

              </div>


              <div className="flex flex-wrap gap-2">

                <span className="px-4 py-2 rounded-lg bg-white/10 text-sm text-slate-300">
                  React
                </span>

                <span className="px-4 py-2 rounded-lg bg-white/10 text-sm text-slate-300">
                  Axios
                </span>

                <span className="px-4 py-2 rounded-lg bg-white/10 text-sm text-slate-300">
                  API
                </span>

                <span className="px-4 py-2 rounded-lg bg-white/10 text-sm text-slate-300">
                  Responsive
                </span>

              </div>

            </div>

          </div>

        </div>

      </main>


      {/* =========================
          FOOTER
      ========================== */}

      <footer className="border-t border-slate-200 bg-white">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            <div>

              <p className="font-bold text-slate-900">
                React Image Gallery
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Built with React and Axios.
              </p>

            </div>


            <p className="text-sm text-slate-400 text-center">
              © 2026 Rajni Jha
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
};

export default App;