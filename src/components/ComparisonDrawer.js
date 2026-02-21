import React, { useContext, useState } from "react";
import { CompareContext } from "../context/CompareContext";

function ComparisonDrawer() {
  const { compareJobs, removeFromCompare, clearAll } =
    useContext(CompareContext);

  const [isOpen, setIsOpen] = useState(true);

  if (compareJobs.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg border-t shadow-2xl z-50">

      <div className="flex justify-between items-center px-8 py-4 border-b">
        <span className="font-semibold text-lg text-gray-800">
          Müqayisə Paneli ({compareJobs.length}/3)
        </span>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-orange-600 font-medium"
        >
          {isOpen ? "Bağla" : "Aç"}
        </button>
      </div>

      {isOpen && (
        <>
          <div className="flex gap-6 overflow-x-auto px-8 py-6 scroll-smooth">

            {compareJobs.map((job) => (
              <div
                key={job.id}
                className="min-w-[280px] bg-gray-100 rounded-2xl p-5 shadow-md hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-gray-800 mb-1">
                  {job.title}
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  {job.company}
                </p>
                <p className="text-orange-600 font-medium mb-3">
                  {job.salary}
                </p>

                <button
                  onClick={() => removeFromCompare(job.id)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Sil
                </button>
              </div>
            ))}
          </div>

          <div className="px-8 pb-6">
            <button
              onClick={clearAll}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-medium transition"
            >
              Hamısını təmizlə
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ComparisonDrawer;