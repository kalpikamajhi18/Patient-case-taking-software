
import { useEffect, useState } from "react";
import API from "../../services/api";

function Pdashboard() {

  const [totalVisits, setTotalVisits] = useState(0);
  const [medicalReports, setMedicalReports] = useState(0);
  const [prescriptions, setPrescriptions] = useState(0);

  const stats = [
    {
      title: "Total Visits",
      value: totalVisits.toString(),
      icon: "📅",
      color: "bg-[#EAF0F6] text-[#3C6087]",
    },
    {
      title: "Medical Reports",
      value: medicalReports.toString(),
      icon: "📄",
      color: "bg-[#EAF0F6] text-[#3C6087]",
    },
    {
      title: "Prescriptions",
      value: prescriptions.toString(),
      icon: "💊",
      color: "bg-[#EAF0F6] text-[#3C6087]",
    },
  ];

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/patient/profile");
        console.log(response.data);
        setProfile(response.data.patient);

        const casesResponse = await API.get("/case/my-cases");
        console.log("My Cases:", casesResponse.data);

        setTotalVisits(casesResponse.data.cases.length);

        const historyResponse = await API.get("/patient/medical-history");
        console.log("Medical History:", historyResponse.data);

        setMedicalReports(
          historyResponse.data.history?.length || 0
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
    <div className="p-5 md:p-8 bg-[#F4F6F9] min-h-screen">

      {/* Welcome Section */}
      <div className="mb-7">
        <p className="text-sm font-medium text-[#3C6087] mb-2">
          PATIENT PORTAL / DASHBOARD
        </p>

        <h1 className="text-2xl md:text-3xl font-semibold text-[#01060C]">
          Welcome back, {profile?.name}! 
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Here's your health overview.
        </p>
      </div>

      {/* Patient Information */}
      <div className="bg-white rounded-xl p-5 md:p-6 border border-gray-200 mb-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

          <div>
            <p className="text-sm text-gray-500 mb-1">
              Patient ID
            </p>

            <h2 className="text-xl font-semibold text-[#3C6087]">
              {profile?.patient_id}
            </h2>
          </div>

          <div className="flex gap-10">
            <div>
              <p className="text-sm text-gray-500 mb-1">
                Age
              </p>

              <p className="font-semibold text-[#01060C]">
                {profile?.age} Years
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">
                Blood Group
              </p>

              <p className="font-semibold text-[#01060C]">
                {profile?.blood_group}
              </p>
            </div>

            {/* <div>
              <p className="text-sm text-gray-500">Last Visit</p>
              <p className="font-semibold text-gray-800">{patient.lastVisit}</p>
            </div> */}
          </div>

        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-7">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-5 rounded-xl border border-gray-200"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">
                  {item.title}
                </p>

                <h2 className="text-3xl font-semibold text-[#01060C] mt-2">
                  {item.value}
                </h2>
              </div>

              <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-xl ${item.color}`}>
                {item.icon}
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-5 md:p-6 border border-gray-200">

        <h2 className="text-lg font-semibold text-[#01060C] mb-4">
          Recent Activity
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-b border-gray-100">
          <div>
            <h3 className="font-medium text-[#01060C]">
              General Checkup
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Dr. Amit Verma
            </p>
          </div>

          <span className="text-sm text-gray-500">
            20 Nov 2026
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4">
          <div>
            <h3 className="font-medium text-[#01060C]">
              Blood Test Report
            </h3>

            <p className="text-sm text-gray-500 mt-1">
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
