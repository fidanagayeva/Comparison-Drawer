import React, { useContext } from "react";
import { CompareContext } from "../context/CompareContext";

function JobCard({ job }) {
  const { addToCompare, compareJobs } = useContext(CompareContext);

  const isSelected = compareJobs.some(
    (item) => item.id === job.id
  );

  return (
    <div className="group relative bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {job.title}
      </h3>

      <p className="text-gray-500 text-sm mb-3">
        {job.company}
      </p>

      <div className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
        {job.salary}
      </div>

      <button
        onClick={() => addToCompare(job)}
        disabled={isSelected}
        className={`w-full py-2.5 rounded-xl font-medium transition-all duration-300
          ${
            isSelected
              ? "bg-gray-300 text-white cursor-not-allowed"
              : "bg-gradient-to-r from-orange-600 to-yellow-600 text-white hover:opacity-90"
          }`}
      >
        {isSelected ? "Seçildi ✓" : "Müqayisə et"}
      </button>

    </div>
  );
}

export default JobCard;