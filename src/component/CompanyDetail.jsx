import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import CompanyDetailsCard from "./CompanyDetailsCard";

const CompanyDetail = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [jobData, setJobData] = useState(null);

  useEffect(() => {
    if (data) {
      const details = data.find((jb) => jb.id === id);
      setJobData(details);
    }
  }, [data, id]);

  if (!jobData) return <div>Loading job details...</div>;

  return (
    <div>
      <CompanyDetailsCard jobData={jobData} />
    </div>
  );
};

export default CompanyDetail;
