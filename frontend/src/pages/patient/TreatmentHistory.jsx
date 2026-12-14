import { useEffect, useState } from "react";
import API from "../../services/api";

function TreatmentHistory() {

  const [treatments, setTreatments] = useState([]);

  // API se data lana
  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const response = await API.get("/patient/prescriptions");

        setTreatments(response.data.prescriptions);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTreatments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Treatment History
      </h2>

      <p className="text-gray-500 mb-6">
        View your previous treatment records.
      </p>

      {treatments.length === 0 ? (
        <p className="text-gray-500">
          No Treatment History Found
        </p>
      ) : (

        <div className="space-y-4">

          {treatments.map((treatment) => (

            <div
              key={treatment.id}
              className="bg-white p-6 rounded-2xl border shadow-sm"
            >

              <h3 className="text-lg font-semibold text-gray-800">
                {treatment.diagnosis}
              </h3>

              <p className="text-gray-500 mt-1">
                {treatment.problem}
              </p>

              <div className="mt-4">
                <p className="text-sm text-gray-400">
                  Visit Date
                </p>

                <p className="text-gray-700">
                  {new Date(treatment.created_at).toLocaleDateString()}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-sm text-gray-400 mb-2">
                  Medicines
                </p>

                {JSON.parse(treatment.medicines).map((medicine, index) => (
                  <div key={index} className="mb-3 text-gray-700">
                    <p>Medicine: {medicine.name}</p>
                    <p>Dosage: {medicine.dosage}</p>
                    <p>Duration: {medicine.duration}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <p className="text-sm text-gray-400">
                  Doctor's Advice
                </p>

                <p className="text-gray-700">
                  {treatment.advice}
                </p>
              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default TreatmentHistory;