
import { Link, useParams } from "react-router-dom";
import API from "../../services/api";
import { useEffect, useState } from "react";

function PatientDetails() {
  const { id } = useParams();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cases, setCases] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await API.get(`/doctor/patients/${id}`);
        setPatient(response.data.patient);

        const casesResponse = await API.get(`/doctor/patients/${id}/cases`);
        setCases(casesResponse.data.cases);

        const historyResponse = await API.get(
          `/doctor/patients/${id}/medical-history`
        );

        setMedicalHistory(historyResponse.data.medicalHistory);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F5F8] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#3C6087]/20 border-t-[#3C6087] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-medium text-gray-500">
            Loading patient details...
          </p>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-[#F3F5F8] flex items-center justify-center p-5">
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center max-w-md w-full">
          <div className="text-4xl mb-4">👤</div>
          <h2 className="text-xl font-bold text-[#01060C]">
            Patient Not Found
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            No patient information is available for this record.
          </p>
        </div>
      </div>
    );
  }

  const infoItems = [
    ["Age", `${patient.age} Years`, "🎂"],
    ["Gender", patient.gender, "👤"],
    ["Blood Group", patient.blood_group, "🩸"],
    ["Phone", patient.phone, "📞"],
    ["Email", patient.email, "✉️"],
    ["Address", patient.address, "📍"],
  ];

  return (
    <div className="min-h-screen bg-[#F3F5F8] p-5 md:p-8 lg:p-10">

      {/* Page Header */}
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[2px] text-[#3C6087] mb-2">
          Patient Management / Records
        </p>

        <h1 className="text-2xl md:text-3xl font-bold text-[#01060C]">
          Patient Details
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Complete patient information and medical history.
        </p>
      </div>

      {/* Patient Profile */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">

        <div className="h-2 bg-[#3C6087]"></div>

        <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

          <div className="flex items-center gap-5">

            <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl bg-[#EAF0F6] border border-[#D7E1ED] text-[#3C6087] flex items-center justify-center text-3xl font-bold">
              {patient.name.charAt(0)}
            </div>

            <div>
              <p className="text-xs text-[#3C6087] font-semibold uppercase tracking-wider mb-1">
                Patient Profile
              </p>

              <h2 className="text-xl md:text-2xl font-bold text-[#01060C]">
                {patient.name}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Patient ID:
                <span className="text-[#3C6087] font-semibold ml-2">
                  {patient.patient_id}
                </span>
              </p>
            </div>

          </div>

          <div className="bg-[#F3F6FA] border border-gray-200 rounded-lg px-5 py-3">
            <p className="text-xs text-gray-500 mb-1">
              Registered Patient
            </p>
            <p className="text-sm font-semibold text-[#3C6087]">
              Medical Record
            </p>
          </div>

        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 mb-6">

        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-gray-100">
          <div className="w-10 h-10 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-[#3C6087] text-lg">
            👤
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#01060C]">
              Personal Information
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Basic patient details and contact information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">

          {infoItems.map(([label, value, icon]) => (
            <div key={label} className="flex items-start gap-3">

              <div className="w-9 h-9 shrink-0 rounded-lg bg-[#F3F6FA] flex items-center justify-center text-sm">
                {icon}
              </div>

              <div className="min-w-0">
                <p className="text-xs text-gray-500 mb-1">
                  {label}
                </p>

                <p className="text-sm font-semibold text-[#01060C] break-words">
                  {value || "Not provided"}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Current Health Problems */}
      <section className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 mb-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7 pb-5 border-b border-gray-100">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-lg">
              🩺
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#01060C]">
                Current Health Problems
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Patient's reported health issues
              </p>
            </div>
          </div>

          <span className="bg-[#EAF0F6] text-[#3C6087] px-4 py-2 rounded-lg text-sm font-semibold w-fit">
            {cases.length} Cases
          </span>

        </div>

        {cases.length === 0 ? (
          <div className="text-center py-12 bg-[#F8FAFC] rounded-lg border border-dashed border-gray-200">
            <div className="text-3xl mb-3">📋</div>
            <p className="text-sm font-semibold text-gray-600">
              No health cases found
            </p>
            <p className="text-xs text-gray-400 mt-1">
              There are no reported health problems for this patient.
            </p>
          </div>
        ) : (
          <div className="space-y-5">

            {cases.map((item, index) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-xl overflow-hidden hover:border-[#3C6087]/40 transition"
              >

                {/* Case Header */}
                <div className="bg-[#F7F9FC] px-5 py-4 flex flex-wrap justify-between items-center gap-3 border-b border-gray-100">

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#3C6087] text-white flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </div>

                    <h3 className="text-base font-bold text-[#01060C]">
                      {item.problem}
                    </h3>
                  </div>

                  <span className="text-xs bg-white border border-gray-200 text-gray-600 px-3 py-2 rounded-md whitespace-nowrap">
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString()
                      : "Date unavailable"}
                  </span>

                </div>

                {/* Case Information */}
                <div className="p-5">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Duration
                      </p>
                      <p className="text-sm font-semibold text-[#01060C]">
                        {item.duration || "Not provided"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Severity
                      </p>
                      <p className="text-sm font-semibold text-[#01060C]">
                        {item.severity || "Not provided"}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Symptoms
                      </p>
                      <p className="text-sm text-[#01060C] leading-6 whitespace-pre-wrap">
                        {item.symptoms || "Not provided"}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Previous Treatment
                      </p>
                      <p className="text-sm text-[#01060C] leading-6">
                        {item.previous_treatment || "Not provided"}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Additional Notes
                      </p>
                      <p className="text-sm text-[#01060C] leading-6">
                        {item.additional_notes || "No additional notes"}
                      </p>
                    </div>

                  </div>

                  {/* Prescription Action */}
                  <div className="flex justify-end mt-6 pt-5 border-t border-gray-100">

                    <Link
                      to={`/doctor/prescription/${item.id}`}
                      className="inline-flex items-center justify-center gap-2 bg-[#3C6087] hover:bg-[#304F70] text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <span className="text-lg leading-none">+</span>
                      Add Prescription
                    </Link>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}
      </section>

      {/* Medical History */}
      <section className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">

        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-gray-100">

          <div className="w-10 h-10 rounded-lg bg-[#EAF0F6] flex items-center justify-center text-lg">
            📋
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#01060C]">
              Medical History
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Previous medical conditions and treatment information
            </p>
          </div>

        </div>

        {medicalHistory.length === 0 ? (
          <div className="text-center py-12 bg-[#F8FAFC] rounded-lg border border-dashed border-gray-200">
            <div className="text-3xl mb-3">📂</div>
            <p className="text-sm font-semibold text-gray-600">
              No medical history available
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Medical history records will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">

            {medicalHistory.map((item, index) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-xl p-5"
              >

                <div className="flex items-center gap-2 mb-5">
                  <span className="w-7 h-7 rounded-lg bg-[#EAF0F6] text-[#3C6087] flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>

                  <h3 className="text-sm font-bold text-[#01060C]">
                    Medical Record {index + 1}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div className="bg-[#F8FAFC] rounded-lg p-4">
                    <p className="text-xs font-semibold text-gray-500 mb-2">
                      Previous Diseases
                    </p>
                    <p className="text-sm font-medium text-[#01060C] whitespace-pre-wrap leading-6">
                      {item.previous_diseases || "Not provided"}
                    </p>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-lg p-4">
                    <p className="text-xs font-semibold text-gray-500 mb-2">
                      Allergies
                    </p>
                    <p className="text-sm font-medium text-[#01060C] whitespace-pre-wrap leading-6">
                      {item.allergies || "Not provided"}
                    </p>
                  </div>

                  <div className="md:col-span-2 bg-[#F8FAFC] rounded-lg p-4">
                    <p className="text-xs font-semibold text-gray-500 mb-2">
                      Current Medications
                    </p>
                    <p className="text-sm font-medium text-[#01060C] whitespace-pre-wrap leading-6">
                      {item.current_medications || "Not provided"}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default PatientDetails;
