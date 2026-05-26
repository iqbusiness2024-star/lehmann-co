"use client";
import CaseSlider from "../components/CaseSlider";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32">
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl top-10"></div>

        <p className="uppercase tracking-[0.3em] text-sm text-blue-400 mb-4 z-10">
          Modern Web Design
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold max-w-5xl leading-tight z-10">
          Lehmann & Co.
          <span className="block text-blue-400">
            Immobilien Management GmbH
          </span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl text-lg z-10">
          Vermietung, Ein- und Verkauf
        </p>

        <div className="flex gap-4 mt-10 z-10">

          <button className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-2xl font-semibold transition shadow-2xl">
            Get Started
          </button>

          {/* ✅ SCROLL BUTTON */}
          <button
            onClick={() => {
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-2xl font-semibold transition"
          >
            View Projects
          </button>

        </div>
      </section>

      {/* Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 pb-24 max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-bold mb-4">Fast Performance</h2>
          <p className="text-gray-400">
            Optimized websites that load quickly and feel smooth.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-bold mb-4">Modern Design</h2>
          <p className="text-gray-400">
            Clean premium UI inspired by modern startups and tech brands.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-bold mb-4">Mobile Ready</h2>
          <p className="text-gray-400">
            Fully responsive design that works on all devices.
          </p>
        </div>
      </section>

      {/* PROJECT CASE */}
      <section
        id="projects"
        className="px-8 pb-24 max-w-7xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-10 text-center">
          Our Projects
        </h2>

        <div className="max-w-4xl mx-auto">
          <CaseSlider
            title="Moderne Immobilienplattform"
            images={[
              "/project1.jpg",
              "/project2.jpg",
              "/project3.jpg",
              "/project4.jpg",
              "/project5.jpg",
              "/project6.jpg"
            ]}
          />
        </div>
      </section>

    </main>
  );
}