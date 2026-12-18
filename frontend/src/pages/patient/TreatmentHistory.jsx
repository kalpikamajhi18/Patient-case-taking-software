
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
    <div className="min-h-screen bg-[#F4F6F9] p-5 md:p-8">

      {/* Header */}
      <div className="mb-7">
        <p className="text-sm font-medium text-[#3C6087] mb-2">
          PATIENT PORTAL / HEALTH RECORDS
        </p>

        <h2 className="text-2xl md:text-3xl font-semibold text-[#01060C]">
          Treatment History
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          View your previous treatment records.
        </p>
      </div>

      {/* Treatment Records */}
      {treatments.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-[#3C6087] text-2xl">
            +
          </div>

          <h3 className="text-lg font-semibold text-[#01060C]">
            No Treatment History Found
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Your previous treatment records will appear here.
          </p>
        </div>
      ) : (

        <div className="space-y-4">

          {treatments.map((treatment) => (

            <div
              key={treatment.id}
              className="bg-white rounded-xl border border-gray-200 p-5 md:p-6"
            >

              {/* Diagnosis Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-gray-100">

                <div>
                  <p className="text-xs font-medium text-[#3C6087] mb-1">
                    DIAGNOSIS
                  </p>

                  <h3 className="text-lg font-semibold text-[#01060C]">
                    {treatment.diagnosis}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {treatment.problem}
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs text-gray-400 mb-1">
                    Visit Date
                  </p>

                  <p className="text-sm font-medium text-[#01060C]">
                    {new Date(treatment.created_at).toLocaleDateString()}
                  </p>
                </div>

              </div>

              {/* Medicines */}
              <div className="mt-5">

                <h4 className="text-sm font-semibold text-[#01060C] mb-3">
                  Prescribed Medicines
                </h4>

                <div className="border border-gray-200 rounded-lg overflow-hidden">

                  {treatment.medicines.map((medicine, index) => (
                    <div
                      key={index}
                      className={`grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 ${
                        index !== treatment.medicines.length - 1
                          ? "border-b border-gray-100"
                          : ""
                      }`}
                    >

                      <div>
                        <p className="text-xs text-gray-400 mb-1">
                          Medicine
                        </p>
                        <p className="text-sm font-medium text-[#01060C]">
                          {medicine.name}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400 mb-1">
                          Dosage
                        </p>
                        <p className="text-sm text-gray-700">
                          {medicine.dosage}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400 mb-1">
                          Duration
                        </p>
                        <p className="text-sm text-gray-700">
                          {medicine.duration}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>
              </div>

              {/* Doctor's Advice */}
              <div className="mt-5 bg-[#F3F6FA] border border-[#E5EBF2] rounded-lg p-4">
                <h4 className="text-sm font-semibold text-[#3C6087] mb-2">
                  Doctor's Advice
                </h4>

                <p className="text-sm text-gray-700 whitespace-pre-wrap">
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
