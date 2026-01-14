import { useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold text-center mb-4 flex justify-center gap-2">
          <FaUserPlus /> Register
        </h2>

        <input className="border p-2 w-full mb-3" placeholder="Username" />
        <input className="border p-2 w-full mb-3" placeholder="Email" />
        <input className="border p-2 w-full mb-4" placeholder="Password" />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>

        <p className="text-center text-blue-600 cursor-pointer mt-3"
          onClick={() => navigate("/")} > Back to Login </p>
      </div>
    </div>
  );
};

export default Register;
