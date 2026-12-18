
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../services/api";

function PatientList() {
  const [totalPatients, setTotalPatients] = useState(0);
  const [allPatients, setAllPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchfilterPatients = async () => {
      try {
        const response = await API.get("/doctor/filter-patients");
        setAllPatients(response.data.patients);
        setTotalPatients(response.data.patients.length);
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

  return (
    <div className="min-h-screen bg-[#F3F5F8] p-5 md:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#3C6087] mb-2">
            PATIENT MANAGEMENT
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#01060C]">
            Patients
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            View and manage all registered patient records.
          </p>
        </div>

        <div className="text-sm text-gray-500">
          Dashboard <span className="mx-2">/</span>
          <span className="font-semibold text-[#3C6087]">Patients</span>
        </div>
      </div>

      {/* Patient Count */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            Total Registered Patients
          </p>
          <h2 className="text-3xl font-bold text-[#01060C] mt-2">
            {totalPatients}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Patients in your records
          </p>
        </div>

        <div className="w-14 h-14 rounded-xl bg-[#EAF0F6] flex items-center justify-center">
          <svg
            className="w-7 h-7 text-[#3C6087]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m16-10a4 4 0 10-8 0 4 4 0 008 0zm4 10v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
            />
          </svg>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <svg
            className="w-5 h-5 text-[#3C6087]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
            <path
              d="m16 16 4 4"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <h2 className="text-sm font-semibold text-[#01060C]">
            Search Patients
          </h2>
        </div>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by patient name or Patient ID..."
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-[#F9FAFC] text-sm text-gray-700 outline-none focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10 transition"
        />
      </div>

      {/* Patient Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 md:p-6 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#01060C]">
              All Patients
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Patient records and personal details
            </p>
          </div>

          <span className="text-xs font-semibold text-[#3C6087] bg-[#EAF0F6] px-3 py-2 rounded-lg w-fit">
            {totalPatients} Total Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-[#F5F7FA] text-gray-500 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-6 py-4 font-semibold">Patient ID</th>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Age / Gender</th>
                <th className="px-6 py-4 font-semibold">Phone</th>
                <th className="px-6 py-4 font-semibold">Health Problem</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {searchTerm.trim() === "" ?
                allPatients.map((patient) => (
                  <tr
                    key={patient.patient_id}
                    className="border-t border-gray-100 hover:bg-[#F8FAFC] transition"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-[#3C6087]">
                      {patient.patient_id}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-[#01060C]">
                      {patient.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.age} / {patient.gender}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.phone}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.problem}
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        to={`/doctor/patients/${patient.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#3C6087] hover:text-[#01060C] transition"
                      >
                        View Details
                        <span>→</span>
                      </Link>
                    </td>
                  </tr>
                )) :
                filteredPatients.map((patient) => (
                  <tr
                    key={patient.patient_id}
                    className="border-t border-gray-100 hover:bg-[#F8FAFC] transition"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-[#3C6087]">
                      {patient.patient_id}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-[#01060C]">
                      {patient.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.age} / {patient.gender}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.phone}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.problem}
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        to={`/doctor/patients/${patient.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#3C6087] hover:text-[#01060C] transition"
                      >
                        View Details
                        <span>→</span>
                      </Link>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {searchTerm.trim() !== "" && filteredPatients.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-gray-700">
                No patients found
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Try searching with another name or Patient ID.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientList;
