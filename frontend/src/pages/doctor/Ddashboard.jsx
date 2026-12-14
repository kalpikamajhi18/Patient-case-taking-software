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
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Today's Patients",
      value: todayPatients,
      icon: "📅",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Total Prescriptions",
      value: totalPrescriptions,
      icon: "💊",
      color: "bg-purple-50 text-purple-600",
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
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.patient_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

 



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
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Doctor Dashboard 👋
        </h1>
        <p className="text-gray-500 mt-2">
          Welcome back, Dr. Amit Verma
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {item.value}
                </h2>
              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${item.color}`}>
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Patient Search */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          Search Patient
        </h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Patient ID or Name..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition">
            Search Patient
          </button> */}
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">
            Recent Patients
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Recently registered patient records
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-4">Patient ID</th>
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Age</th>
                <th className="px-6 py-4">Health Problem</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

           {searchTerm.trim() === "" ? 
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-blue-600 font-medium">
                    {patient.patient_id}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {patient.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {patient.problem}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {patient.created_at}
                  </td>
                  <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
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
             <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-blue-600 font-medium">
                    {patient.patient_id}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {patient.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {patient.problem}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {patient.created_at}
                  </td>
                  <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                    {new Date(patient.created_at).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                </tr>
              ))}
            </tbody>}
          </table>
        </div>

      </div>
    </div>
  );
}

export default Ddashboard;