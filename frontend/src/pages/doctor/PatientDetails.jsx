import { Link, useParams } from "react-router-dom";
import API from "../../services/api";
import { useEffect, useState } from "react";

function PatientDetails() {
  const { id } = useParams();

  // const patient = {
  //   id: id || "PAT001",
  //   name: "Rahul Sharma",
  //   age: 24,
  //   gender: "Male",
  //   phone: "9876543210",
  //   email: "rahul@gmail.com",
  //   bloodGroup: "B+",
  //   address: "Jabalpur, Madhya Pradesh",
  //   problem: "Fever and Headache",
  //   duration: "3 Days",
  //   symptoms: ["Fever", "Headache", "Weakness"],
  //   allergies: "Dust Allergy",
  //   previousDiseases: "No major previous diseases",
  //   medications: "Paracetamol",
  // };


  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cases, setCases] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await API.get(`/doctor/patients/${id}`);
        setPatient(response.data.patient);
        const casesResponse = await API.get(`/doctor/patients/${id}/cases`);
        setCases(casesResponse.data.cases);
        const historyResponse = await API.get(
          `/doctor/patients/${id}/medical-history`
        );

        setMedicalHistory(historyResponse.data.medicalHistory);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id]);

  if (loading) return <p>Loading patient details...</p>;

  if (!patient) return <p>Patient not found</p>;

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
              Patient ID: {patient.patient_id}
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
            ["Blood Group", patient.blood_group],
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

      {/* Current Health Problems */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">

        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Current Health Problems
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Patient's reported health issues
            </p>
          </div>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
            {cases.length} Cases
          </span>
        </div>

        {cases.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No health cases found for this patient.
          </div>
        ) : (
          <div className="space-y-5">
            {cases.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
              >
                <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.problem}
                  </h3>

                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString()
                      : "Date unavailable"}
                  </span>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium text-gray-800">
                      {item.duration || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Severity</p>
                    <p className="font-medium text-gray-800">
                      {item.severity || "Not provided"}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500 mb-1">Symptoms</p>
                    <p className="font-medium text-gray-800 whitespace-pre-wrap">
                      {item.symptoms || "Not provided"}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500">Previous Treatment</p>
                    <p className="font-medium text-gray-800">
                      {item.previous_treatment || "Not provided"}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500">Additional Notes</p>
                    <p className="font-medium text-gray-800">
                      {item.additional_notes || "No additional notes"}
                    </p>
                  </div>

                </div>
                <div className="flex justify-end mt-5 pt-4 border-t border-gray-100">
                  <Link
                    to={`/doctor/prescription/${item.id}`}
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm"
                  >
                    <span>+</span>
                    Add Prescription
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Medical History */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">

        <h2 className="text-xl font-semibold text-gray-800 mb-5">
          Medical History
        </h2>

        {medicalHistory.length === 0 ? (
          <p className="text-center py-6 text-gray-500">
            No medical history available.
          </p>
        ) : (
          <div className="space-y-4">
            {medicalHistory.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-xl p-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      Previous Diseases
                    </p>
                    <p className="font-medium text-gray-800 whitespace-pre-wrap">
                      {item.previous_diseases || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      Allergies
                    </p>
                    <p className="font-medium text-gray-800 whitespace-pre-wrap">
                      {item.allergies || "Not provided"}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-500 mb-1">
                      Current Medications
                    </p>
                    <p className="font-medium text-gray-800 whitespace-pre-wrap">
                      {item.current_medications || "Not provided"}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default PatientDetails;