import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold text-center mb-4">
          Login
        </h2>

        <div className="flex items-center border p-2 mb-3">
          <FaUser className="mr-2 text-gray-500" />
          <input className="w-full outline-none" placeholder="Username" />
        </div>

        <div className="flex items-center border p-2 mb-4">
          <FaLock className="mr-2 text-gray-500" />
          <input type="password"
            className="w-full outline-none"
            placeholder="Password"/>
        </div>

        <button onClick={() => navigate("/dashboard")}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Login
        </button>

        <p className="text-sm text-center mt-3 text-blue-600 cursor-pointer"
          onClick={() => navigate("/register")}>
          Create account
        </p>
      </div>
    </div>
  );
};

export default Login;
