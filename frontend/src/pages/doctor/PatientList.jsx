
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
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Patients
        </h1>
        <p className="text-gray-500 mt-2">
          Manage and view all registered patients.
        </p>
      </div>

      {/* Patient Count */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <p className="text-sm text-gray-500">Total Registered Patients</p>
        <h2 className="text-3xl font-bold text-blue-600 mt-2">
          {totalPatients}
        </h2>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by patient name or Patient ID..."
          className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Patient Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">
            All Patients
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-4">Patient ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Age / Gender</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Health Problem</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {searchTerm.trim()==="" ?
                 allPatients.map((patient) => (
                <tr
                  key={patient.patient_id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-blue-600">
                    {patient.patient_id}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-800 whitespace-nowrap">
                    {patient.name}
                  </td>

                  <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                    {patient.age} / {patient.gender}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {patient.phone}
                  </td>

                  <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                    {patient.problem}
                  </td>

                  <td className="px-6 py-4">
                    <Link
                      to={`/doctor/patients/${patient.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))  :
              filteredPatients.map((patient) => (
                <tr
                  key={patient.patient_id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-blue-600">
                    {patient.patient_id}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-800 whitespace-nowrap">
                    {patient.name}
                  </td>

                  <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                    {patient.age} / {patient.gender}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {patient.phone}
                  </td>

                  <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                    {patient.problem}
                  </td>

                  <td className="px-6 py-4">
                    <Link
                      to={`/doctor/patients/${patient.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default PatientList;