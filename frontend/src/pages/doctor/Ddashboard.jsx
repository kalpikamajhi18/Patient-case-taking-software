
import { useEffect, useState } from "react";
import API from "../../services/api";

function Ddashboard() {
  const [totalPatients, setTotalPatients] = useState(0);
  const [todayPatients, setTodayPatients] = useState(0);
  const [totalPrescriptions, setTotalPrescriptions] = useState(0);

  const stats = [
    {
      title: "Total Patients",
      value: totalPatients,
      icon: "👥",
      color: "bg-[#EAF0F6] text-[#3C6087]",
    },
    {
      title: "Today's Patients",
      value: todayPatients,
      icon: "📅",
      color: "bg-[#EAF0F6] text-[#3C6087]",
    },
    {
      title: "Total Prescriptions",
      value: totalPrescriptions,
      icon: "💊",
      color: "bg-[#EAF0F6] text-[#3C6087]",
    },
  ];

  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [allPatients, setAllPatients] = useState([]);

  useEffect(() => {
    const fetchRecentPatients = async () => {
      try {
        const response = await API.get("/doctor/recent-patients");
        setPatients(response.data.patients);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchRecentPatients();
  }, []);

  useEffect(() => {
    const fetchfilterPatients = async () => {
      try {
        const response = await API.get("/doctor/filter-patients");
        setTotalPatients(response.data.patients.length);
        setAllPatients(response.data.patients);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchfilterPatients();
  }, []);

 const filteredPatients = allPatients.filter((patient) =>
  (patient.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
  (patient.patient_id || "").toLowerCase().includes(searchTerm.toLowerCase())
);
console.log(filteredPatients);

  useEffect(() => {
    const fetchTodayPatients = async () => {
      try {
        const response = await API.get("/doctor/today-patients");
        setTodayPatients(response.data.totalPatients);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchTodayPatients();
  }, []);

  useEffect(() => {
    const fetchTotalPrescriptions = async () => {
      try {
        const response = await API.get("/doctor/total-prescriptions");
        setTotalPrescriptions(response.data.totalPrescriptions);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchTotalPrescriptions();
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F5F8] p-5 md:p-8 lg:p-10">

      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-9">

        <div>
          <p className="text-[#3C6087] text-xs font-bold uppercase tracking-[2px] mb-2">
            Overview
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-[#01060C]">
            Doctor Dashboard
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Welcome back, Dr. Amit Verma
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3">
          <div className="w-9 h-9 bg-[#EAF0F6] rounded-full flex items-center justify-center text-[#3C6087]">
            <span>🩺</span>
          </div>

          <div>
            <p className="text-xs text-gray-400">Your Workspace</p>
            <p className="text-sm font-semibold text-[#01060C]">
              Doctor Panel
            </p>
          </div>
        </div>

      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-9">

        {stats.map((item, index) => (
          <div
            key={item.title}
            className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#3C6087]/50 transition duration-200"
          >
            <div className="flex items-start justify-between">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold text-[#01060C] mt-3">
                  {item.value}
                </h2>

                <p className="text-xs text-gray-400 mt-2">
                  Overview statistics
                </p>
              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${item.color}`}>
                {item.icon}
              </div>

            </div>

            <div className="mt-5 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-[#3C6087] rounded-full"></div>
            </div>

          </div>
        ))}

      </div>

      {/* Search Patient */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">

        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#01060C]">
            Find a Patient
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Search patient records using their name or unique patient ID.
          </p>
        </div>

        <div className="relative max-w-xl">

          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Patient ID or Name..."
            className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-gray-200 bg-[#FAFBFC] text-sm text-[#01060C] outline-none focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10 transition placeholder:text-gray-400"
          />

        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        {/* Table Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

          <div>
            <h2 className="text-lg font-bold text-[#01060C]">
              Recent Patients
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Recently registered patient records
            </p>
          </div>

          <div className="bg-[#EAF0F6] text-[#3C6087] px-3 py-2 rounded-lg text-xs font-semibold w-fit">
            Patient Records
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-[#F7F9FB] text-gray-500 text-xs uppercase tracking-wider">

              <tr>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">
                  Patient ID
                </th>

                <th className="px-6 py-4 font-semibold whitespace-nowrap">
                  Patient Name
                </th>

                <th className="px-6 py-4 font-semibold">
                  Age
                </th>

                <th className="px-6 py-4 font-semibold whitespace-nowrap">
                  Health Problem
                </th>

                <th className="px-6 py-4 font-semibold whitespace-nowrap">
                  Date
                </th>

                <th className="px-6 py-4 font-semibold">
                  Status
                </th>
              </tr>

            </thead>

            {searchTerm.trim() === "" ?
              <tbody className="divide-y divide-gray-100">

                {patients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="hover:bg-[#F7F9FB] transition duration-150"
                  >

                    <td className="px-6 py-4 text-[#3C6087] font-semibold text-sm whitespace-nowrap">
                      {patient.patient_id}
                    </td>

                    <td className="px-6 py-4 font-semibold text-[#01060C] text-sm whitespace-nowrap">
                      {patient.name}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {patient.age}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {patient.problem}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm whitespace-nowrap">
                      {patient.created_at}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm whitespace-nowrap">
                      {new Date(patient.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                  </tr>
                ))}

              </tbody>
              :
              <tbody className="divide-y divide-gray-100">

                {filteredPatients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="hover:bg-[#F7F9FB] transition duration-150"
                  >

                    <td className="px-6 py-4 text-[#3C6087] font-semibold text-sm whitespace-nowrap">
                      {patient.patient_id}
                    </td>

                    <td className="px-6 py-4 font-semibold text-[#01060C] text-sm whitespace-nowrap">
                      {patient.name}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {patient.age}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {patient.problem}
                    </td>

                   <td className="px-6 py-4 text-gray-600 text-sm whitespace-nowrap">
                    {patient.created_at}
                    </td>

                    <td className="px-6 py-4 text-gray-600 text-sm whitespace-nowrap">
                      {new Date(patient.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                  </tr>
                ))}

              </tbody>
            }

          </table>

        </div>

      </div>

    </div>
  );
}

export default Ddashboard;
