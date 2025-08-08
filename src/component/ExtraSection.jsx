import React from 'react';
import { motion } from 'framer-motion';

const ExtraSection = () => {
  // Animation variants for sections
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Animation variants for grid items
  const gridItemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
    hover: {
      scale: 1.05,
      boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.1)',
      transition: { duration: 0.2 },
    },
  };

  // Animation variants for table rows
  const tableRowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, delay: index * 0.1 },
    }),
    hover: {
      backgroundColor: '#f0fdf4',
      transition: { duration: 0.2 },
    },
  };

  return (
    <div>
      {/* Extra Section 1: Job Preparation Hub */}
      <motion.section
        className=" rounded-2xl p-6 shadow-md mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <h2 className="text-2xl font-semibold mb-4 text-purple-700">🎯 Job Preparation Hub</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: '📝 Resume Templates',
              desc: 'Download modern and professional resume templates tailored for different roles.',
            },
            {
              title: '🎤 Mock Interviews',
              desc: 'Practice with AI-based mock interviews and get instant feedback on your performance.',
            },
            {
              title: '📚 Aptitude Test Materials',
              desc: 'Sharpen your problem-solving skills with curated aptitude questions and answers.',
            },
            {
              title: '📺 Career Webinars',
              desc: 'Join live sessions with industry experts and get insider tips on job hunting.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400"
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true }}
              variants={gridItemVariants}
            >
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Extra Section 2: Track Your Applications */}
      <motion.section
        className="bg-sky-50 rounded-2xl p-6 shadow-md mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <h2 className="text-2xl font-semibold mb-4 text-green-700">📌 Track Your Applications</h2>
        <p className="mb-4">Stay organized and never miss an update! View your current application status at a glance.</p>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-green-50 rounded-xl overflow-hidden">
            <thead className="bg-green-200">
              <tr>
                <th className="py-2 px-4 text-left">Company</th>
                <th className="py-2 px-4 text-left">Position</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  company: 'TechNova',
                  position: 'UI Designer',
                  status: 'In Review',
                  statusColor: 'text-yellow-600',
                  lastUpdated: 'May 3, 2025',
                },
                {
                  company: 'SoftWorld',
                  position: 'Backend Developer',
                  status: 'Selected for Interview',
                  statusColor: 'text-green-600',
                  lastUpdated: 'May 1, 2025',
                },
                {
                  company: 'LogicEra',
                  position: 'QA Engineer',
                  status: 'Rejected',
                  statusColor: 'text-red-600',
                  lastUpdated: 'Apr 28, 2025',
                },
              ].map((row, index) => (
                <motion.tr
                  key={index}
                  className="border-t"
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  variants={tableRowVariants}
                >
                  <td className="py-2 px-4">{row.company}</td>
                  <td className="py-2 px-4">{row.position}</td>
                  <td className={`py-2 px-4 ${row.statusColor}`}>{row.status}</td>
                  <td className="py-2 px-4">{row.lastUpdated}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
};

export default ExtraSection;













// import React from 'react'

// const ExtraSection = () => {
//   return (
//     <div>
//     {/* extra 1 no section */}
//     <section className="bg-white rounded-2xl p-6 shadow-md mb-10">
//   <h2 className="text-2xl font-semibold mb-4 text-purple-700">🎯 Job Preparation Hub</h2>
//   <div className="grid md:grid-cols-2 gap-4">
//     <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
//       <h3 className="text-lg font-bold">📝 Resume Templates</h3>
//       <p>Download modern and professional resume templates tailored for different roles.</p>
//     </div>
//     <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
//       <h3 className="text-lg font-bold">🎤 Mock Interviews</h3>
//       <p>Practice with AI-based mock interviews and get instant feedback on your performance.</p>
//     </div>
//     <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
//       <h3 className="text-lg font-bold">📚 Aptitude Test Materials</h3>
//       <p>Sharpen your problem-solving skills with curated aptitude questions and answers.</p>
//     </div>
//     <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
//       <h3 className="text-lg font-bold">📺 Career Webinars</h3>
//       <p>Join live sessions with industry experts and get insider tips on job hunting.</p>
//     </div>
//   </div>
// </section>


// {/* extra section 2 no */}

// <section className="bg-white rounded-2xl p-6 shadow-md mb-10">
//   <h2 className="text-2xl font-semibold mb-4 text-green-700">📌 Track Your Applications</h2>
//   <p className="mb-4">Stay organized and never miss an update! View your current application status at a glance.</p>
//   <div className="overflow-x-auto">
//     <table className="min-w-full bg-green-50 rounded-xl overflow-hidden">
//       <thead className="bg-green-200">
//         <tr>
//           <th className="py-2 px-4 text-left">Company</th>
//           <th className="py-2 px-4 text-left">Position</th>
//           <th className="py-2 px-4 text-left">Status</th>
//           <th className="py-2 px-4 text-left">Last Updated</th>
//         </tr>
//       </thead>
//       <tbody>
//         <tr className="border-t">
//           <td className="py-2 px-4">TechNova</td>
//           <td className="py-2 px-4">UI Designer</td>
//           <td className="py-2 px-4 text-yellow-600">In Review</td>
//           <td className="py-2 px-4">May 3, 2025</td>
//         </tr>
//         <tr className="border-t">
//           <td className="py-2 px-4">SoftWorld</td>
//           <td className="py-2 px-4">Backend Developer</td>
//           <td className="py-2 px-4 text-green-600">Selected for Interview</td>
//           <td className="py-2 px-4">May 1, 2025</td>
//         </tr>
//         <tr className="border-t">
//           <td className="py-2 px-4">LogicEra</td>
//           <td className="py-2 px-4">QA Engineer</td>
//           <td className="py-2 px-4 text-red-600">Rejected</td>
//           <td className="py-2 px-4">Apr 28, 2025</td>
//         </tr>
//       </tbody>
//     </table>
//   </div>
// </section>
//     </div>
//   )
// }

// export default ExtraSection
