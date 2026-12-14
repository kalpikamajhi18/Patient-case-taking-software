import { useState } from "react";
import API from "../../services/api";

function CaseForm() {
  const [formData, setFormData] = useState({
    problem: "",
    duration: "",
    symptoms: "",
    severity: "",
    previousTreatment: "",
    additionalNotes: "",
  });

  const [report, setReport] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/case/add", {
        problem: formData.problem,
        duration: formData.duration,
        symptoms: formData.symptoms,
        severity: formData.severity,
        previous_treatment: formData.previousTreatment,
        additional_notes: formData.additionalNotes,
      });

      alert("Case submitted successfully!");

      setFormData({
        problem: "",
        duration: "",
        symptoms: "",
        severity: "",
        previousTreatment: "",
        additionalNotes: "",
      });

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Failed to submit case!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Submit Your Case
        </h1>
        <p className="text-gray-500 mt-2">
          Please provide details about your current health problem.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm"
      >

        {/* Current Problem */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Main Health Problem *
          </label>

          <input
            type="text"
            name="problem"
            value={formData.problem}
            onChange={handleChange}
            placeholder="What health problem are you facing?"
            required
            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Duration and Severity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Problem Duration *
            </label>

            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 3 days, 1 week"
              required
              className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Problem Severity *
            </label>

            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Severity</option>
              <option value="Mild">Mild</option>
              <option value="Moderate">Moderate</option>
              <option value="Severe">Severe</option>
            </select>
          </div>

        </div>

        {/* Symptoms */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Symptoms *
          </label>

          <textarea
            name="symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            placeholder="Describe the symptoms you are experiencing..."
            required
            rows="4"
            className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Previous Treatment */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Previous Treatment (If Any)
          </label>

          <textarea
            name="previousTreatment"
            value={formData.previousTreatment}
            onChange={handleChange}
            placeholder="Mention any previous treatment or medicines..."
            rows="3"
            className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Additional Notes */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Additional Notes
          </label>

          <textarea
            name="additionalNotes"
            value={formData.additionalNotes}
            onChange={handleChange}
            placeholder="Any other information you want to share..."
            rows="3"
            className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Medical Report Upload */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Upload Medical Reports (Optional)
          </label>

          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setReport(e.target.files[0] || null)}
            className="w-full border border-gray-200 rounded-xl p-3 text-sm"
          />

          <p className="text-xs text-gray-400 mt-2">
            Supported formats: PDF, JPG, PNG
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition"
        >
          Submit Case Details
        </button>

      </form>
    </div>
  );
}

export default CaseForm;