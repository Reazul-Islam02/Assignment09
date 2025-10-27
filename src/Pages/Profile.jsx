import { useState, useEffect } from "react";
import { auth } from "../Firebase.config";
import { updateProfile, onAuthStateChanged } from "firebase/auth";
import { toast } from "react-toastify";
import useDynamicTitle from "../hooks/useDynamicTitle";

const Profile = () => {
  useDynamicTitle("Profile");
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setName(currentUser?.displayName || "");
      setPhotoURL(currentUser?.photoURL || "");
    });
    return () => unsubscribe();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(auth.currentUser, { displayName: name, photoURL });
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!user) return <div className="loading loading-spinner"></div>;

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h2 className="text-3xl font-bold mb-4 text-center">My Profile</h2>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body bg-white">
          <p><strong>Name:</strong> {user.displayName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <img src={user.photoURL} alt="Profile" className="w-20 h-20 rounded-full mx-auto" />
          <form onSubmit={handleUpdate} className="form-control mt-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="input input-bordered mb-4 bg-white"
            />
            <input
              type="text"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="Photo URL"
              className="input input-bordered mb-4 bg-white"
            />
            <button type="submit" className="btn btn-primary">Update Profile</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;


