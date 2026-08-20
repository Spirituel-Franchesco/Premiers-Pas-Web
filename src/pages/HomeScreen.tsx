import { useNavigate } from "react-router-dom";

const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen min-w-full bg-yellow-100 flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-yellow-500 my-5">Home Screen</h1>
      <div className="flex flex-wrap justify-center gap-4 items-center md:w-1/4 mt-4 md:mt-0">
        <button
          className="bg-blue-500 text-white font-bold px-4 m-4 py-2 rounded"
          onClick={() => navigate("/admin-steps")}
        >
          admin-steps
        </button>
        <button
          className="bg-blue-500 text-white font-bold px-4 m-4 py-2 rounded"
          onClick={() => navigate("/transport")}
        >
          transport
        </button>
        <button
          className="bg-blue-500 text-white font-bold px-4 m-4 py-2 rounded"
          onClick={() => navigate("/health")}
        >
          health
        </button>
        <button
          className="bg-blue-500 text-white font-bold px-4 m-4 py-2 rounded"
          onClick={() => navigate("/vocabulary")}
        >
          vocabulary
        </button>
        <button
          className="bg-blue-500 text-white font-bold px-4 m-4 py-2 rounded"
          onClick={() => navigate("/climate")}
        >
          climate
        </button>
        <button
          className="bg-blue-500 text-white font-bold px-4 m-4 py-2 rounded"
          onClick={() => navigate("/daily-life")}
        >
          daily-life
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
