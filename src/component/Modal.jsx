


import React from 'react'

const Modal = ({jobData,item}) => {
    console.log(jobData)
  return (
    <div>
        {/* Open the modal using document.getElementById('ID').showModal() method */}


<dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle sm:m-10">
<div className="max-w-max mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header Image Section */}
      <div className="relative">
        <img
          src={item.bannerImage}
          alt="UI/UX Design"
          className="w-full h-48 object-cover"
        />
      </div>

      {/* Job Details Section */}
      <div className="p-4">
        <p className="text-gray-600 text-sm">Type: <span className="font-semibold">{item.jobType}</span></p>
        <p className="text-gray-600 text-sm">Salary: <span className="font-semibold">{item.salary}</span></p>
        <p className="text-gray-600 text-sm">Location: <span className="font-semibold">{item.location}</span></p>

        <h3 className="text-lg font-semibold mt-2">Description: {item.description}</h3>

        <h3 className="text-lg font-semibold mt-2">Requirements:</h3>
        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
          {item.requirements.map(req => <>
          <li>{req}</li>
          </>)}
        </ul>

        {/* Buttons */}
        <div className="flex justify-between mt-4">

            <a target='_blank' className="bg-blue-600 text-white pt-2 px-2 rounded hover:bg-blue-700" href={jobData.website}> Apply</a>
          {/* <a className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Apply
          </a> */}
          <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Close</button>
      </form>
    </div>
        </div>
      </div>
    </div>
</dialog>
      
    </div>
  )
}

export default Modal
