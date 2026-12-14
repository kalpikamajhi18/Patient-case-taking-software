import { useEffect, useState } from "react";
import API from "../../services/api";

function MedicalHistory() {
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    previous_diseases: "",
    allergies: "",
    current_medications: "",
  });

  // Fetch Medical History
  const fetchMedicalHistory = async () => {
    try {
      const response = await API.get("/patient/medical-history");
      setMedicalHistory(response.data.history || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchMedicalHistory();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add Medical History
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/patient/medical-history", formData);

      alert("Medical history added successfully!");

      setFormData({
        previous_diseases: "",
        allergies: "",
        current_medications: "",
      });

      setShowForm(false);
      fetchMedicalHistory();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Failed to add medical history");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Medical History
          </h1>
          <p className="text-gray-500 mt-2">
            Keep track of your previous health records.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition"
        >
          {showForm ? "Close Form" : "+ Add Medical History"}
        </button>
      </div>

      {/* Add Medical History Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Add Medical Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Previous Diseases
              </label>
              <textarea
                name="previous_diseases"
                value={formData.previous_diseases}
                onChange={handleChange}
                placeholder="Enter previous diseases..."
                rows="3"
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Allergies
              </label>
              <textarea
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
                placeholder="Enter allergies..."
                rows="3"
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Medications
              </label>
              <textarea
                name="current_medications"
                value={formData.current_medications}
                onChange={handleChange}
                placeholder="Enter current medications..."
                rows="3"
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
              >
                Save Medical History
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Medical History Records */}
      {medicalHistory.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-lg font-semibold text-gray-800">
            No Medical History Found
          </h2>
          <p className="text-gray-500 mt-2">
            Add your medical details to keep your health records updated.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {medicalHistory.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-gray-800">
                  Medical Record
                </h2>
                <span className="text-xs text-gray-500">
                  {item.created_at
                    ? new Date(item.created_at).toLocaleDateString()
                    : ""}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                {/* Previous Diseases */}
                <div className="bg-blue-50 rounded-xl p-5">
                  <h3 className="font-semibold text-blue-700 mb-3">
                    Previous Diseases
                  </h3>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">
                    {item.previous_diseases || "No details added"}
                  </p>
                </div>

                {/* Allergies */}
                <div className="bg-red-50 rounded-xl p-5">
                  <h3 className="font-semibold text-red-700 mb-3">
                    Allergies
                  </h3>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">
                    {item.allergies || "No details added"}
                  </p>
                </div>

                {/* Current Medications */}
                <div className="bg-green-50 rounded-xl p-5">
                  <h3 className="font-semibold text-green-700 mb-3">
                    Current Medications
                  </h3>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">
                    {item.current_medications || "No details added"}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default MedicalHistory;