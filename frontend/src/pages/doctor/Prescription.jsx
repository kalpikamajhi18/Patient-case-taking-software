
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
    <div className="min-h-screen bg-[#F3F5F8] p-5 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold tracking-wider text-[#3C6087] mb-2">
          MEDICAL RECORDS
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#01060C]">
              Add Prescription
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Record diagnosis, prescribed medicines and medical advice.
            </p>
          </div>

          <div className="bg-[#E8EEF5] border border-[#D8E2ED] rounded-lg px-4 py-3 w-fit">
            <p className="text-xs text-gray-500 font-medium">CASE REFERENCE</p>
            <p className="text-sm font-bold text-[#3C6087] mt-1">
              #{id}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-5xl bg-white border border-gray-200 rounded-xl overflow-hidden"
      >

        {/* Form Header */}
        <div className="bg-[#01060C] px-6 md:px-8 py-5">
          <h2 className="text-lg font-semibold text-white">
            Prescription Details
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Fill in the required medical information below.
          </p>
        </div>

        <div className="p-5 md:p-8">

          {/* Diagnosis */}
          <section className="mb-9">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-[#3C6087] font-bold">
                01
              </div>
              <div>
                <h2 className="text-base font-bold text-[#01060C]">
                  Diagnosis
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Enter the patient's diagnosis.
                </p>
              </div>
            </div>

            <textarea
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="Enter diagnosis..."
              required
              rows="4"
              className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-700 bg-[#FAFBFC] outline-none focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10 transition resize-y"
            />
          </section>

          <div className="border-t border-gray-100 mb-8" />

          {/* Medicines */}
          <section className="mb-9">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-[#3C6087] font-bold">
                  02
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#01060C]">
                    Medicines
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Add prescribed medication details.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={addMedicine}
                className="px-4 py-2.5 rounded-lg bg-[#3C6087] hover:bg-[#2E4D70] text-white text-sm font-medium transition w-fit"
              >
                + Add Medicine
              </button>
            </div>

            {medicines.length === 0 && (
              <div className="border border-dashed border-gray-300 rounded-lg py-9 px-4 text-center bg-[#FAFBFC]">
                <div className="text-2xl text-[#3C6087] mb-2">+</div>
                <p className="text-sm font-medium text-gray-600">
                  No medicines added yet
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Click on Add Medicine to enter medication details.
                </p>
              </div>
            )}

            {medicines.map((medicine, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 md:p-5 mb-4 bg-[#FAFBFC]"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-[#3C6087]">
                    Medicine {index + 1}
                  </h3>

                  {medicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMedicine(index)}
                      className="text-xs font-medium text-red-500 hover:text-red-700 transition"
                      aria-label="Remove medicine"
                    >
                      Remove ×
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-2">
                      Medicine Name
                    </label>
                    <input
                      type="text"
                      placeholder="Medicine Name"
                      value={medicine.name}
                      onChange={(e) =>
                        handleMedicineChange(index, "name", e.target.value)
                      }
                      required
                      className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none bg-white focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-2">
                      Dosage
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 1 tablet"
                      value={medicine.dosage}
                      onChange={(e) =>
                        handleMedicineChange(index, "dosage", e.target.value)
                      }
                      required
                      className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none bg-white focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 5 days"
                      value={medicine.duration}
                      onChange={(e) =>
                        handleMedicineChange(index, "duration", e.target.value)
                      }
                      required
                      className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none bg-white focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10"
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>

          <div className="border-t border-gray-100 mb-8" />

          {/* Advice */}
          <section className="mb-9">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-[#3C6087] font-bold">
                03
              </div>
              <div>
                <h2 className="text-base font-bold text-[#01060C]">
                  Doctor's Advice
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Add additional instructions for the patient.
                </p>
              </div>
            </div>

            <textarea
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
              placeholder="Enter additional advice..."
              rows="4"
              className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-700 bg-[#FAFBFC] outline-none focus:border-[#3C6087] focus:ring-2 focus:ring-[#3C6087]/10 transition resize-y"
            />
          </section>

          {/* Actions */}
          <div className="border-t border-gray-200 pt-6 flex flex-col-reverse sm:flex-row justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 rounded-lg border border-gray-300 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[#3C6087] hover:bg-[#2E4D70] text-white text-sm font-semibold transition"
            >
              Save Prescription
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}

export default Prescription;
