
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

  const labelClass = "block text-sm font-medium text-[#01060C] mb-2";
  const inputClass = "w-full border border-gray-300 rounded-lg px-3.5 py-3 text-sm text-[#01060C] outline-none focus:border-[#3C6087] focus:ring-1 focus:ring-[#3C6087] transition";

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-5 md:p-8">

      {/* Header */}
      <div className="mb-6">
        <p className="text-sm font-medium text-[#3C6087] mb-2">
          PATIENT PORTAL / CASE SUBMISSION
        </p>

        <h1 className="text-2xl md:text-3xl font-semibold text-[#01060C]">
          Submit Your Case
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Provide details about your current health problem.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl bg-white rounded-xl border border-gray-200 p-5 md:p-7"
      >

        {/* Current Problem */}
        <div className="mb-6">
          <label className={labelClass}>
            Main Health Problem *
          </label>

          <input
            type="text"
            name="problem"
            value={formData.problem}
            onChange={handleChange}
            placeholder="What health problem are you facing?"
            required
            className={inputClass}
          />
        </div>

        {/* Duration and Severity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

          <div>
            <label className={labelClass}>
              Problem Duration *
            </label>

            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 3 days, 1 week"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Problem Severity *
            </label>

            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              required
              className={inputClass}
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
          <label className={labelClass}>
            Symptoms *
          </label>

          <textarea
            name="symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            placeholder="Describe the symptoms you are experiencing..."
            required
            rows="4"
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Previous Treatment */}
        <div className="mb-6">
          <label className={labelClass}>
            Previous Treatment (If Any)
          </label>

          <textarea
            name="previousTreatment"
            value={formData.previousTreatment}
            onChange={handleChange}
            placeholder="Mention any previous treatment or medicines..."
            rows="3"
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Additional Notes */}
        <div className="mb-6">
          <label className={labelClass}>
            Additional Notes
          </label>

          <textarea
            name="additionalNotes"
            value={formData.additionalNotes}
            onChange={handleChange}
            placeholder="Any other information you want to share..."
            rows="3"
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Medical Report Upload */}
        <div className="mb-7">
          <label className={labelClass}>
            Upload Medical Reports (Optional)
          </label>

          <div className="border border-dashed border-gray-300 rounded-lg p-4 bg-[#F8FAFC]">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setReport(e.target.files[0] || null)}
              className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#3C6087] file:text-white file:cursor-pointer hover:file:bg-[#304F70]"
            />

            <p className="text-xs text-gray-400 mt-2">
              Supported formats: PDF, JPG, PNG
            </p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end border-t border-gray-100 pt-5">
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#3C6087] hover:bg-[#304F70] text-white px-7 py-3 rounded-lg text-sm font-medium transition"
          >
            Submit Case Details
          </button>
        </div>

      </form>
    </div>
  );
}

export default CaseForm;
