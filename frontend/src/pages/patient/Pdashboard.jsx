import { useEffect, useState } from "react";
import API from "../../services/api";

function Pdashboard() {
  const patient = {
    name: "Rahul Sharma",
    patientId: "PAT001",
    age: 24,
    bloodGroup: "B+",
    lastVisit: "20 Nov 2026",
  };

    const [totalVisits, setTotalVisits] = useState(0);
    const [medicalReports, setMedicalReports] = useState(0);
    const [prescriptions, setPrescriptions] = useState(0);

  const stats = [
    {
      title: "Total Visits",
      value: totalVisits.toString(),
      icon: "📅",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Medical Reports",
      value: medicalReports.toString(),
      icon: "📄",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Prescriptions",
      value: prescriptions.toString() ,
      icon: "💊",
      color: "bg-green-50 text-green-600",
    },
  ];

  const [profile, setProfile] = useState(null);


useEffect(() => {
  const fetchProfile = async () => {
    try {
      const response = await API.get("/patient/profile");
      console.log(response.data)
      setProfile(response.data.patient);
      const casesResponse = await API.get("/case/my-cases");
     console.log("My Cases:", casesResponse.data);
//      const totalVisits = casesResponse.data.cases.length;
// console.log("Total Visits:", totalVisits);
setTotalVisits(casesResponse.data.cases.length);
const historyResponse = await API.get("/patient/medical-history");
console.log("Medical History:", historyResponse.data);
setMedicalReports(
  historyResponse.data.medicalHistory?.length || 0
);
const prescriptionResponse = await API.get("/patient/prescriptions");

setPrescriptions(
  prescriptionResponse.data.prescriptions?.length || 0
);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  fetchProfile();
}, []);

  return (
    <div className="p-6 md:p-8 bg-gray-50 min-h-screen">

      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Welcome back, {profile?.name}! 👋
        </h1>
        <p className="text-gray-500 mt-2">
          Here's your health overview.
        </p>
      </div>

      {/* Patient Information */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

          <div>
            <p className="text-sm text-gray-500 mb-1">
              Patient ID
            </p>
            <h2 className="text-xl font-bold text-blue-600">
              {profile?.patient_id}
            </h2>
          </div>

          <div className="flex gap-8">
            <div>
              <p className="text-sm text-gray-500">Age</p>
              <p className="font-semibold text-gray-800">{profile?.age} Years</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Blood Group</p>
              <p className="font-semibold text-gray-800">{profile?.blood_group}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Last Visit</p>
              <p className="font-semibold text-gray-800">{patient.lastVisit}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">{item.title}</p>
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

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">

        <h2 className="text-lg font-bold text-gray-800 mb-5">
          Recent Activity
        </h2>

        <div className="flex items-center justify-between py-4 border-b border-gray-100">
          <div>
            <h3 className="font-medium text-gray-800">
              General Checkup
            </h3>
            <p className="text-sm text-gray-500">
              Dr. Amit Verma
            </p>
          </div>

          <span className="text-sm text-gray-500">
            20 Nov 2026
          </span>
        </div>

        <div className="flex items-center justify-between py-4">
          <div>
            <h3 className="font-medium text-gray-800">
              Blood Test Report
            </h3>
            <p className="text-sm text-gray-500">
              Medical Report Uploaded
            </p>
          </div>

          <span className="text-sm text-gray-500">
            15 Nov 2026
          </span>
        </div>

      </div>

    </div>
  );
}

export default Pdashboard;