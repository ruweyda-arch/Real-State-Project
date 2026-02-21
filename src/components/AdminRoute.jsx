import { Navigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../context/AuthContext.jsx";

const AdminRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    Swal.fire({
      icon: "warning",
      title: "Access denied",
      text: "Please login to access this page.",
      timer: 1600,
      showConfirmButton: false,
    });
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  if (currentUser.role !== "admin") {
    Swal.fire({
      icon: "error",
      title: "Admin only",
      text: "You don't have permission to access the admin dashboard.",
      timer: 1800,
      showConfirmButton: false,
    });
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
