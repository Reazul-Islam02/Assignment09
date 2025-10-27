import { Link } from "react-router-dom";
import useDynamicTitle from "../hooks/useDynamicTitle";

const NotFound = () => {
  useDynamicTitle("Not Found");
  return (
    <div className="container mx-auto p-4 text-center">
      <h2 className="text-5xl font-bold text-error">404</h2>
      <p className="text-2xl my-4">Page Not Found</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
};

export default NotFound;