function MedicalHistory() {
  const medicalHistory = {
    previousDiseases: ["Asthma", "Fever (2024)"],
    allergies: ["Dust allergy"],
    currentMedications: ["None"],
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Medical History
        </h2>
        <p className="text-gray-500 mt-1">
          View your previous medical records and health information.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">
            Previous Diseases
          </h3>
          {medicalHistory.previousDiseases.map((item, index) => (
            <div key={index} className="p-3 mb-2 bg-blue-50 rounded-lg text-gray-700">
              {item}
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">
            Allergies
          </h3>
          {medicalHistory.allergies.map((item, index) => (
            <div key={index} className="p-3 mb-2 bg-red-50 rounded-lg text-gray-700">
              {item}
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 md:col-span-2">
          <h3 className="font-semibold text-gray-800 mb-4">
            Current Medications
          </h3>
          {medicalHistory.currentMedications.map((item, index) => (
            <div key={index} className="p-3 mb-2 bg-green-50 rounded-lg text-gray-700">
              {item}
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-5">
        Note: This is sample data for the UI demonstration.
      </p>
    </div>
  );
}

export default MedicalHistory;