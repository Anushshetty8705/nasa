"use client";
import React, { useState, useEffect } from "react";
import PublicationCard from "./PublicationCard";
import AddResearchModal from "./AddResearchModal";
import RecentResearch from "./RecentResearch";

export default function DashboardPage({ publications }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [recentPublications, setRecentPublications] = useState([]);
  const [show, setShow] = useState(false);
  const [activeView, setActiveView] = useState("opened");

  // Load recent publications from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("recentPublications");
    if (stored) setRecentPublications(JSON.parse(stored));
  }, []);

  // Search + Filter logic
  const filteredPublications = publications.filter(
    (pub) =>
      pub.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || pub.category === filter)
  );

  const categories = ["All", ...new Set(publications.map((p) => p.category))];

  // Add publication to "recently opened"
  const addToRecent = (pub) => {
    setRecentPublications((prev) => {
      const updated = [pub, ...prev.filter((p) => p.link !== pub.link)].slice(0, 10);
      localStorage.setItem("recentPublications", JSON.stringify(updated));
      return updated;
    });
  };

  // Just a sample function for demo
  function publicationlength() {
    console.log("Publication count updated:", publications.length + 1);
  }

  return (
    <div className="min-h-screen text-white p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-4xl font-bold mb-6 text-cyan-400">Research Dashboard</h1>
        <button
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors"
          onClick={() => { setShow(true); console.log("Add Research button clicked"); }}
        >
          ADD Research
        </button>
      </div>

      {/* Add Research Modal */}
      <AddResearchModal
        show={show}
        onClose={() => setShow(false)}
        publicationlength={publicationlength}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-r from-purple-700 to-blue-700 p-6 rounded-xl shadow-lg flex flex-col items-center">
          <h2 className="text-2xl font-bold text-white">Total Publications</h2>
          <p className="text-cyan-300 text-3xl mt-2">{publications.length}</p>
        </div>
      </div>

      {/* View Switch: Recently Opened / Added */}
      <div className="mb-10">
        <div className="flex border-b border-gray-700 mb-4">
          <button
            className={`px-4 py-2 text-lg font-medium ${
              activeView === "opened"
                ? "text-cyan-400 border-b-2 border-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setActiveView("opened")}
          >
            Recently Opened
          </button>
          <button
            className={`px-4 py-2 text-lg font-medium ${
              activeView === "added"
                ? "text-cyan-400 border-b-2 border-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setActiveView("added")}
          >
            Recently Added
          </button>
        </div>

        {/* Recently Opened Section */}
        {activeView === "opened" && (
          <div>
            {recentPublications.length === 0 ? (
              <p className="text-gray-400">No recent publications.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {recentPublications.map((pub, i) => (
                  <div key={i} className="flex justify-center">
                    <PublicationCard
                      publication={pub}
                      onClick={(clickedPub) => addToRecent(clickedPub)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Recently Added Section */}
        {activeView === "added" && <RecentResearch />}
      </div>
    </div>
  );
}
