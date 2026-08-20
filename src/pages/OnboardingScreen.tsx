import { useNavigate } from "react-router-dom";

const OnboardingScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen min-w-full bg-gray-100 flex flex-col items-center justify-center">
      {/* <h1 className="text-2xl font-bold text-yellow-500">Onboarding Screen</h1>
      <div>
        <h2>Home Screen.</h2>
      </div> */}
      <h1 className="text-yellow-500">Onboarding Screen</h1>
      <h1 className="text-blue-500 m-4">Onboarding Screen 2</h1>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => navigate("/home")}
      >
        Home
      </button>
    </div>
  );
};

export default OnboardingScreen;
