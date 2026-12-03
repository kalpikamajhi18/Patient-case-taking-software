function TreatmentHistory() {
  const treatments = [
    {
      id: 1,
      doctor: "Dr. Amit Verma",
      date: "12 Nov 2026",
      diagnosis: "Viral Fever",
      medicine: "As prescribed by doctor",
      status: "Completed",
    },
    {
      id: 2,
      doctor: "Dr. Neha Sharma",
      date: "20 Oct 2026",
      diagnosis: "Common Cold",
      medicine: "As prescribed by doctor",
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Treatment History
        </h2>
        <p className="text-gray-500 mt-1">
          View your previous consultations and treatment records.
        </p>
      </div>

      <div className="space-y-4">
        {treatments.map((treatment) => (
          <div
            key={treatment.id}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {treatment.diagnosis}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {treatment.doctor}
                </p>
              </div>

              <span className="w-fit px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                {treatment.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-400">Visit Date</p>
                <p className="text-sm font-medium text-gray-700 mt-1">
                  {treatment.date}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Prescription</p>
                <p className="text-sm font-medium text-gray-700 mt-1">
                  {treatment.medicine}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400 mt-5">
        Note: Sample treatment records are displayed for UI demonstration.
      </p>
    </div>
  );
}

export default TreatmentHistory;