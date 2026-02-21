import React from "react";
import JobCard from "./components/JobCard";
import ComparisonDrawer from "./components/ComparisonDrawer";

const jobs = [
  { id: 1, title: "Frontend Developer", company: "Tech LLC", salary: "1500 AZN" },
  { id: 2, title: "Backend Developer", company: "Code Studio", salary: "1800 AZN" },
  { id: 3, title: "UI/UX Designer", company: "DesignPro", salary: "1200 AZN" },
  { id: 4, title: "Project Manager", company: "Business Group", salary: "2000 AZN" },
  { id: 5, title: "DevOps Engineer", company: "CloudSys", salary: "2200 AZN" },
  { id: 6, title: "Mobile Developer", company: "AppTech", salary: "1700 AZN" },
  { id: 7, title: "QA Engineer", company: "TestLab", salary: "1400 AZN" },
  { id: 8, title: "Data Analyst", company: "DataCorp", salary: "1900 AZN" },
  { id: 9, title: "System Admin", company: "NetGroup", salary: "1600 AZN" },
  { id: 10, title: "Product Owner", company: "AgilePro", salary: "2100 AZN" },
  { id: 11, title: "AI Engineer", company: "FutureTech", salary: "3000 AZN" },
  { id: 12, title: "Cyber Security", company: "SecureIT", salary: "2500 AZN" },
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-10">
      
      <h1 className="text-4xl font-bold mb-10 text-center text-orange-600">
        Jobing.az
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <ComparisonDrawer />
    </div>
  );
}

export default App;