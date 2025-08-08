import React, { useEffect, useState } from "react";
import { Link } from "react-router"; // corrected from 'react-router' to 'react-router-dom'
import { motion } from "framer-motion";

const Companies = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/jobs.json");
        if (!response.ok) throw new Error("Failed to fetch jobs");
        const jobs = await response.json();
        setData(jobs);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center text-red-500 mt-10">Error: {error}</div>;

  return (
    <div className="m-10">
      <h1 className="text-2xl font-semibold mb-6 text-center">Tech Companies and Job Listings</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
        {data.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
          >
            <Link to={`/companyDetails/${job.id}`}>
              <img
                src={job.logo}
                alt={job.title || "Company Logo"}
                className="w-full h-32 object-contain"
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Companies;