import React, { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { Helmet } from "react-helmet-async";

const UserProfile = () => {
  const { user, profile } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(user?.photoURL || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    const name = e.target.fullName.value.trim();
    const photoUrl = e.target.photoUrl.value.trim();

    if (!name) {
      setError("Full name is required");
      setIsLoading(false);
      return;
    }

    try {
      await profile({
        displayName: name,
        photoURL: photoUrl || null,
      });
      setSuccess("Profile updated successfully!");
      setPhotoPreview(photoUrl || "");
    } catch (err) {
      setError("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoUrlChange = (e) => {
    setPhotoPreview(e.target.value.trim() || "");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center py-10 px-4">
        <Helmet>
            <title>Profile</title>
        </Helmet>
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-5xl w-full flex flex-col md:flex-row gap-10">
        
        {/* Profile Card */}
        <div className="flex-1 bg-gradient-to-tr from-indigo-500 to-green-600 rounded-xl p-6 text-white shadow-lg flex flex-col items-center justify-center">
          <img
            src={user?.photoURL || "https://via.placeholder.com/150?text=User"}
            alt={user?.displayName || "User"}
            className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover mb-4"
          />
          <h2 className="text-2xl font-semibold">
            {user?.displayName || "Anonymous"}
          </h2>
          <p className="text-sm mt-2 text-slate-100">
            ✉️ {user?.email || "No email provided"}
          </p>
        </div>



        {/* Edit Form */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Edit Profile</h2>
          <p className="text-gray-500 mb-4 text-sm">Make changes to your profile info</p>

          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md mb-4 text-sm font-medium">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-md mb-4 text-sm font-medium">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                defaultValue={user?.displayName || ""}
                placeholder="Your full name"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50"
              />
            </div>

            <div>
              <label htmlFor="photoUrl" className="block text-sm font-medium text-gray-700 mb-1">
                Profile Photo URL
              </label>
              <input
                type="url"
                name="photoUrl"
                defaultValue={user?.photoURL || ""}
                onChange={handlePhotoUrlChange}
                placeholder="https://example.com/photo.jpg"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image Preview
              </label>
              <img
                src={photoPreview || "https://via.placeholder.com/150?text=Preview"}
                alt="Preview"
                className="w-24 h-24 rounded-full object-cover border shadow-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-green-600 hover:from-indigo-700 hover:to-purple-700 transition-transform transform ${
                isLoading ? "opacity-70 cursor-not-allowed" : "hover:scale-105"
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z"></path>
                  </svg>
                  Updating...
                </div>
              ) : (
                "Update Profile"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
