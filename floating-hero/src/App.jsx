import FloatingCard from "./components/FloatingCard";
import {
  FaGavel,
  FaFileAlt,
  FaCheckSquare,
  FaReceipt,
  FaUserCircle,
} from "react-icons/fa";

function App() {
  return (
    <div className="relative min-h-screen h-screen overflow-hidden">
      {/* Background Blobs */}
      {/* <div className="blob w-80 h-80 bg-blue-300 top-20 left-10"></div>
      <div className="blob w-96 h-96 bg-indigo-300 bottom-10 right-10"></div> */}

      <div className="relative z-10 grid md:grid-cols-1 items-center px-8 md:px-30 min-h-screen">
        {/* LEFT SIDE TEXT */}
        <div className="mt-10 md:mt-20">
          <h1 className="text-4xl md:text-5xl leading-tight text-gray-600">
            A single platform to <br />
            <span className="text-gray-800 font-semibold">manage</span> every
            part of <br />
            your <span className="text-gray-800 font-semibold">legal work</span>
          </h1>

          <p className="mt-6 text-gray-500 max-w-md">
            Track matters, coordinate schedules, manage <br />
            clients, centralize documents, and handle <br />
            communication — all in one system.
          </p>
        </div>

        {/* RIGHT SIDE FLOATING AREA */}
        <div className="hidden md:block h-[550px]">
          {/* Billing */}
          <FloatingCard
            icon={<FaReceipt />}
            label="Billing"
            rotation="12deg"
            bg="bg-gradient-to-r from-blue-500 to-blue-600"
            className="top-[36%] left-[48%]"
            width="w-[335px]"
          />

          {/* Matters */}
          <FloatingCard
            icon={<FaGavel />}
            label="Matters"
            rotation="-12deg"
            bg="bg-orange-500"
            className="top-[48%] left-[20%]"
            width="w-[265px]"
          />

          {/* Tasks */}
          <FloatingCard
            icon={<FaCheckSquare />}
            label="Tasks"
            rotation="0deg"
            bg="bg-[#2c2340]"
            textColor="text-orange-400"
            className="top-[62%] left-[33%]"
            width="w-[265px]"
          />

          {/* Documents */}
          <FloatingCard
            icon={<FaFileAlt />}
            label="Documents"
            rotation="-8deg"
            bg="bg-[#2c2340]"
            textColor="text-orange-400"
            className="top-[62%] right-[10%]"
            width="w-[335px]"
          />

          {/* Portal Card */}
          <FloatingCard
            rotation="4deg"
            bg="bg-indigo-300"
            textColor="text-black"
            className="left-[46%] top-[49%] w-64"
            px="px-8"
            py="py-3"
            width="w-[300px]"
          >
            <div className="flex items-center gap-3">
              <FaUserCircle className="text-3xl" />
              <div>
                <p className="font-semibold text-sm">John Doe - Portal</p>
                <p className="text-xs text-gray-700">
                  Hey! Could you review a <br />
                  document for me?
                  <br />
                  <span>
                    {" "}
                    <span className="underline"> MAT-2233 </span> 2h ago
                  </span>
                </p>
              </div>
            </div>
          </FloatingCard>
        </div>
      </div>
    </div>
  );
}

export default App;
