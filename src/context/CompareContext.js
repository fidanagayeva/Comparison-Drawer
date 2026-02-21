import React, { createContext, useState, useEffect } from "react";

export const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareJobs, setCompareJobs] = useState([]);

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("compareJobs"));
    if (storedJobs) {
      setCompareJobs(storedJobs);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("compareJobs", JSON.stringify(compareJobs));
  }, [compareJobs]);

  const addToCompare = (job) => {
    setCompareJobs((prev) => {

      if (prev.some((item) => item.id === job.id)) {
        return prev;
      }

      if (prev.length >= 3) {
        alert("Maksimum 3 vakansiya seçə bilərsiniz!");
        return prev; 
      }

      return [...prev, job];
    });
  };

  const removeFromCompare = (id) => {
    setCompareJobs((prev) =>
      prev.filter((job) => job.id !== id)
    );
  };

  const clearAll = () => {
    setCompareJobs([]);
  };

  return (
    <CompareContext.Provider
      value={{ compareJobs, addToCompare, removeFromCompare, clearAll }}
    >
      {children}
    </CompareContext.Provider>
  );
};