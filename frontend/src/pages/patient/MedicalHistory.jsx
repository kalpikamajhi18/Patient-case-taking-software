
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

  const labelClass = "block text-sm font-medium text-[#01060C] mb-2";
  const inputClass = "w-full border border-gray-300 rounded-lg px-3.5 py-3 text-sm text-[#01060C] outline-none focus:border-[#3C6087] focus:ring-1 focus:ring-[#3C6087] transition";

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-5 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
        <div>
          <p className="text-sm font-medium text-[#3C6087] mb-2">
            PATIENT PORTAL / HEALTH RECORDS
          </p>

          <h1 className="text-2xl md:text-3xl font-semibold text-[#01060C]">
            Medical History
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Keep track of your previous health records.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#3C6087] hover:bg-[#304F70] text-white px-5 py-3 rounded-lg text-sm font-medium transition"
        >
          {showForm ? "Close Form" : "+ Add Medical History"}
        </button>
      </div>

      {/* Add Medical History Form */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 md:p-6 mb-7">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#01060C]">
              Add Medical Details
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Enter your previous health information below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className={labelClass}>
                Previous Diseases
              </label>
              <textarea
                name="previous_diseases"
                value={formData.previous_diseases}
                onChange={handleChange}
                placeholder="Enter previous diseases..."
                rows="3"
                className={`${inputClass} resize-y`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Allergies
              </label>
              <textarea
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
                placeholder="Enter allergies..."
                rows="3"
                className={`${inputClass} resize-y`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Current Medications
              </label>
              <textarea
                name="current_medications"
                value={formData.current_medications}
                onChange={handleChange}
                placeholder="Enter current medications..."
                rows="3"
                className={`${inputClass} resize-y`}
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#3C6087] text-white text-sm hover:bg-[#304F70] transition"
              >
                Save Medical History
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Medical History Records */}
      {medicalHistory.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-[#3C6087] text-2xl">
            +
          </div>

          <h2 className="text-lg font-semibold text-[#01060C]">
            No Medical History Found
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Add your medical details to keep your health records updated.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {medicalHistory.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-200 p-5 md:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5 pb-4 border-b border-gray-100">
                <h2 className="font-semibold text-[#01060C]">
                  Medical Record
                </h2>

                <span className="text-xs text-gray-500">
                  {item.created_at
                    ? new Date(item.created_at).toLocaleDateString()
                    : ""}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Previous Diseases */}
                <div className="bg-[#F3F6FA] rounded-lg p-4 border border-[#E5EBF2]">
                  <h3 className="font-semibold text-[#3C6087] text-sm mb-2">
                    Previous Diseases
                  </h3>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap break-words">
                    {item.previous_diseases || "No details added"}
                  </p>
                </div>

                {/* Allergies */}
                <div className="bg-[#F3F6FA] rounded-lg p-4 border border-[#E5EBF2]">
                  <h3 className="font-semibold text-[#3C6087] text-sm mb-2">
                    Allergies
                  </h3>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap break-words">
                    {item.allergies || "No details added"}
                  </p>
                </div>

                {/* Current Medications */}
                <div className="bg-[#F3F6FA] rounded-lg p-4 border border-[#E5EBF2]">
                  <h3 className="font-semibold text-[#3C6087] text-sm mb-2">
                    Current Medications
                  </h3>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap break-words">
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
