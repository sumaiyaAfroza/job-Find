
import React, { useContext, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Link, useLocation, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Bounce } from 'react-toastify';
import { Helmet } from 'react-helmet-async';

const Register = () => {
  const { createSign, profile } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  // Map Firebase error codes to user-friendly messages
  const getFirebaseErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'This email is already registered.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters.';
      case 'auth/operation-not-allowed':
        return 'Email/password accounts are not enabled.';
      case 'auth/invalid-credential':
        return 'Invalid credentials provided.';
      default:
        return 'An error occurred. Please try again.';
    }
  };

  const handleReg = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;
    console.log(name, email, photo, password);

    const passRegex = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/;
    if (!passRegex.test(password)) {
      const errorMessage = 'Password must include a digit, lowercase, uppercase, and be at least 6 characters.';
      toast.error(errorMessage, {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
        transition: Bounce,
      });
      return;
    }

    createSign(email, password)
      .then((result) => {
        console.log(result);
        profile({ displayName: name, photoURL: photo })
          .then(() => {
            console.log('profile updated');
            toast.success('Registration successful!', {
              position: 'top-right',
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'colored',
              transition: Bounce,
            });
          })
          .catch((error) => {
            console.log(error);
            toast.error('Failed to update profile.', {
              position: 'top-right',
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'colored',
              transition: Bounce,
            });
          });
        navigate(location.state || '/');
      })
      .catch((error) => {
        console.log(error);
        const errorMessage = getFirebaseErrorMessage(error.code);
        setError(errorMessage);
        toast.error(errorMessage, {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'colored',
          transition: Bounce,
        });
      });
  };

  // Animation variants for the form container
  const formContainerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Animation variants for input fields
  const inputVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: index * 0.1, ease: 'easeOut' },
    }),
  };

  // Animation variants for the button
  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.2)',
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.95 },
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <Helmet>
        <title>Register</title>
      </Helmet>
      <motion.div
        className="border border-slate-300 rounded-lg p-6 max-w-md shadow-[0_2px_22px_-4px_rgba(93,96,127,0.2)] max-md:mx-auto"
        initial="hidden"
        animate="visible"
        variants={formContainerVariants}
      >
        <form onSubmit={handleReg} className="space-y-6">
          <div className="mb-12">
            <h3 className="text-slate-900 text-3xl font-semibold">Register</h3>
            <p className="text-slate-500 text-sm mt-6 leading-relaxed">
              Sign up to create your account and start your journey with us.
            </p>
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>

          {[
            { name: 'name', type: 'text', label: 'User name', placeholder: 'Enter user name' },
            { name: 'photo', type: 'text', label: 'Photo URL', placeholder: 'Enter photo URL' },
            { name: 'email', type: 'email', label: 'Email', placeholder: 'Enter user email' },
            { name: 'password', type: 'password', label: 'Password', placeholder: 'Enter password' },
          ].map((field, index) => (
            <motion.div
              key={field.name}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={inputVariants}
            >
              <label className="text-slate-800 text-sm font-medium mb-2 block">{field.label}</label>
              <div className="relative flex items-center">
                <input
                  name={field.name}
                  type={field.type}
                  required
                  className="w-full text-sm text-slate-800 border border-slate-300 pl-4 pr-10 py-3 rounded-lg outline-blue-600"
                  placeholder={field.placeholder}
                />
                {field.name === 'name' && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#bbb"
                    stroke="#bbb"
                    className="w-[18px] h-[18px] absolute right-4"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="10" cy="7" r="6" data-original="#000000"></circle>
                    <path
                      d="M14 15H6a5 5 0 0 0-5 5 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 5 5 0 0 0-5-5zm8-4h-2.59l.3-.29a1 1 0 0 0-1.42-1.42l-2 2a1 1 0 0 0 0 1.42l2 2a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42l-.3-.29H22a1 1 0 0 0 0-2z"
                      data-original="#000000"
                    ></path>
                  </svg>
                )}
                {field.name === 'password' && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#bbb"
                    stroke="#bbb"
                    className="w-[18px] h-[18px] absolute right-4 cursor-pointer"
                    viewBox="0 0 128 128"
                  >
                    <path
                      d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z"
                      data-original="#000000"
                    ></path>
                  </svg>
                )}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={inputVariants}
            custom={4}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-3 block text-sm text-slate-500">
                Remember me
              </label>
            </div>
          </motion.div>

          <motion.div
            className="!mt-12"
            initial="hidden"
            animate="visible"
            variants={inputVariants}
            custom={5}
          >
            <motion.button
              type="submit"
              className="w-full shadow-xl py-2.5 px-4 text-[15px] font-medium tracking-wide rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
              whileHover="hover"
              whileTap="tap"
              variants={buttonVariants}
            >
              Sign up
            </motion.button>
            <p className="text-sm !mt-6 text-center text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 font-medium hover:underline ml-1 whitespace-nowrap">
                Log in
              </Link>
            </p>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;