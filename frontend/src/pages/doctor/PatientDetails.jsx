import { Link, useParams } from "react-router-dom";

function PatientDetails() {
  const { id } = useParams();

  const patient = {
    id: id || "PAT001",
    name: "Rahul Sharma",
    age: 24,
    gender: "Male",
    phone: "9876543210",
    email: "rahul@gmail.com",
    bloodGroup: "B+",
    address: "Jabalpur, Madhya Pradesh",
    problem: "Fever and Headache",
    duration: "3 Days",
    symptoms: ["Fever", "Headache", "Weakness"],
    allergies: "Dust Allergy",
    previousDiseases: "No major previous diseases",
    medications: "Paracetamol",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Patient Details
          </h1>
          <p className="text-gray-500 mt-2">
            Complete patient information and medical history.
          </p>
        </div>

        <Link
          to={`/doctor/prescription/${patient.id}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-medium text-center"
        >
          + Add Prescription
        </Link>
      </div>

      {/* Patient Profile */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold">
            {patient.name.charAt(0)}
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {patient.name}
            </h2>
            <p className="text-sm text-gray-500">
              Patient ID: {patient.id}
            </p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-6">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            ["Age", `${patient.age} Years`],
            ["Gender", patient.gender],
            ["Blood Group", patient.bloodGroup],
            ["Phone", patient.phone],
            ["Email", patient.email],
            ["Address", patient.address],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-sm text-gray-500 mb-1">{label}</p>
              <p className="font-medium text-gray-800">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Current Health Problem */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-5">
          Current Health Problem
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-5">
          <div>
            <p className="text-sm text-gray-500 mb-1">Main Problem</p>
            <p className="font-medium text-gray-800">{patient.problem}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">Duration</p>
            <p className="font-medium text-gray-800">{patient.duration}</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-3">Symptoms</p>

        <div className="flex flex-wrap gap-2">
          {patient.symptoms.map((symptom) => (
            <span
              key={symptom}
              className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm"
            >
              {symptom}
            </span>
          ))}
        </div>
      </div>

      {/* Medical History */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-800 mb-5">
          Medical History
        </h2>

        <div className="space-y-5">
          <div>
            <p className="text-sm text-gray-500 mb-1">Previous Diseases</p>
            <p className="text-gray-800 font-medium">
              {patient.previousDiseases}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">Allergies</p>
            <p className="text-gray-800 font-medium">
              {patient.allergies}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">Current Medications</p>
            <p className="text-gray-800 font-medium">
              {patient.medications}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default PatientDetails;