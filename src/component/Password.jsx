
import React, { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

// Animation variants for the card
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Animation variants for form elements
const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: index * 0.2, ease: "easeOut" },
  }),
};

// Button hover and tap animations
const buttonVariants = {
  hover: { scale: 1.05, boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.2)" },
  tap: { scale: 0.95 },
};

const Password = () => {
    const {reset} = use(AuthContext)
  const [email, setEmail] = useState("");
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const emailFromLogin = params.get("email");
    if (emailFromLogin) {
      setEmail(decodeURIComponent(emailFromLogin));
    }
  }, [location]);

  const handleResetPassword = (e) => {
    e.preventDefault();
    window.location.href = "https://mail.google.com";
    const email = e.target.email.value
    console.log(email)
     
    reset(email)
    .then(()=>{
        console.log('reset password')
    })
    .catch(error =>{
        console.log(error)
    })

    window.location.href = "https://mail.google.com";
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-sky-100 to-purple-100 flex items-center justify-center py-10"
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <motion.div
        className="bg-white max-w-md w-full rounded-lg shadow-2xl p-6"
        variants={cardVariants}
      >
        <motion.h1
          className="text-2xl font-bold text-slate-900 text-center"
          custom={0}
          variants={childVariants}
        >
          Reset Password
        </motion.h1>
        <form onSubmit={handleResetPassword} className="space-y-6 mt-4">
          <motion.div custom={1} variants={childVariants}>
            <label className="block text-sm font-medium text-slate-700">
              Your Email
            </label>
            <input
              required
              type="email"
              name="email"
              placeholder="Enter your email"
              className="mt-1 w-full px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </motion.div>
          <motion.button
            type="submit"
            className="w-full py-2.5 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none"
            custom={2}
            variants={childVariants}
            whileHover="hover"
            whileTap="tap"
            variants={buttonVariants}
          >
            Reset Password
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Password;