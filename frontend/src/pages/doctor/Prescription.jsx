import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";

function Prescription() {
  const { id } = useParams();
  const navigate = useNavigate();

 const [diagnosis, setDiagnosis] = useState("");
const [medicines, setMedicines] = useState([]);
const [advice, setAdvice] = useState("");

  const handleMedicineChange = (index, field, value) => {
    const updatedMedicines = [...medicines];
    updatedMedicines[index][field] = value;
    setMedicines(updatedMedicines);
  };

  const addMedicine = () => {
    setMedicines([
      ...medicines,
      { name: "", dosage: "", duration: "" },
    ]);
  };

  const removeMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await API.post(
      `/doctor/cases/${id}/prescription`,
      {
        diagnosis,
        medicines,
        advice,
      }
    );

    alert(response.data.message || "Prescription added successfully!");
    navigate(-1);

  } catch (error) {
    console.log(error.response?.data || error);
    alert(
      error.response?.data?.message || "Failed to save prescription."
    );
  }
};

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Add Prescription
        </h1>
        <p className="text-gray-500 mt-2">
          Enter diagnosis and medication details.
        </p>
        <p className="text-sm text-blue-600 mt-2">
          Case ID: {id}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm"
      >

        {/* Diagnosis */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Diagnosis
          </h2>

          <textarea
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="Enter diagnosis..."
            required
            rows="3"
            className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Medicines */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              Medicines
            </h2>

            <button
              type="button"
              onClick={addMedicine}
              className="text-blue-600 font-medium text-sm hover:text-blue-800"
            >
              + Add Medicine
            </button>
          </div>

          {medicines.map((medicine, index) => (
            <div
              key={index}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-xl"
            >
              <input
                type="text"
                placeholder="Medicine Name"
                value={medicine.name}
                onChange={(e) =>
                  handleMedicineChange(index, "name", e.target.value)
                }
                required
                className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Dosage (e.g. 1 tablet)"
                value={medicine.dosage}
                onChange={(e) =>
                  handleMedicineChange(index, "dosage", e.target.value)
                }
                required
                className="border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Duration"
                  value={medicine.duration}
                  onChange={(e) =>
                    handleMedicineChange(index, "duration", e.target.value)
                  }
                  required
                  className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                {medicines.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMedicine(index)}
                    className="text-red-500 px-2"
                    aria-label="Remove medicine"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Advice */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Doctor's Advice
          </h2>

          <textarea
            value={advice}
            onChange={(e) => setAdvice(e.target.value)}
            placeholder="Enter additional advice..."
            rows="3"
            className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium"
          >
            Save Prescription
          </button>
        </div>

      </form>
    </div>
  );
}

export default Prescription;