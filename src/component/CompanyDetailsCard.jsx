import React from "react";
import Modal from "./Modal";

const CompanyDetailsCard = ({ jobData }) => {
    console.log(jobData)
  if (!jobData || !jobData.jobs) {
    return <div>No job details available.</div>;
  }

  
  return (
    <div>
        <div className="space-y-2 text-center">
          <div className="flex justify-center items-center ">
          <img className="w-36 " src= {jobData.logo} alt="" />
          </div>
           <h1>{jobData.name}</h1>
           <h1>{jobData.industry}</h1>
           <h1>{jobData.location}</h1>
        </div>

      {jobData.jobs.map((item, index) => (
       <>
    

        <div className="w-[70%] p-10 m-8 bg-gray-100">
        <h1 key={index}>{item.title}</h1>
        <h1 key={index}>{item.jobType}</h1>
        <h1 key={index}>{item.salary}</h1>
        <button className="btn bg-blue-700 text-white" onClick={()=>document.getElementById('my_modal_5').showModal()}>Detail</button>
       
        </div>
        <Modal item={item} jobData={jobData}></Modal>
       </>
      ))}
    </div>
  );
};

export default CompanyDetailsCard;
