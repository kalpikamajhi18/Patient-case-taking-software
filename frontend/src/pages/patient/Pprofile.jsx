
import { useState, useEffect } from "react";
import API from "../../services/api";

function Pprofile() {

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/patient/profile");
        setProfile(response.data.patient);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F6F9] p-5 md:p-8">

      {/* Page Heading */}
      <div className="mb-7">
        <p className="text-sm font-medium text-[#3C6087] mb-2">
          PATIENT PORTAL / ACCOUNT
        </p>

        <h2 className="text-2xl md:text-3xl font-semibold text-[#01060C]">
          My Profile
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          View and manage your personal information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 md:p-7">

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-gray-100">

          <div className="w-20 h-20 shrink-0 rounded-full bg-[#EAF0F6] text-[#3C6087] flex items-center justify-center text-3xl font-semibold">
            {profile?.name.charAt(0)}
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-xl font-semibold text-[#01060C]">
              {profile?.name}
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Patient ID: {profile?.patient_id}
            </p>

            <span className="inline-block mt-3 px-3 py-1 bg-[#EAF0F6] text-[#3C6087] rounded-md text-xs font-medium">
              Active Patient
            </span>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mt-7">
          <h3 className="text-lg font-semibold text-[#01060C] mb-5">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">

            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Patient ID</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.patient_id}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Age</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.age} Years
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Gender</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.gender}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="font-medium text-[#01060C] mt-1 break-all">
                {profile?.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.phone}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Blood Group</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.blood_group}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium text-[#01060C] mt-1">
                {profile?.address}
              </p>
            </div>

          </div>
        </div>

        {/* Edit Button */}
        <div className="mt-8 pt-5 border-t border-gray-100 flex justify-end">
          <button
            className="bg-[#3C6087] hover:bg-[#304F70] text-white px-6 py-2.5 rounded-lg text-sm font-medium transition"
            onClick={() => alert("Edit feature will be added later")}
          >
            Edit Profile
          </button>
        </div>

      </div>

      <p className="text-xs text-gray-400 mt-4">
        Note: Sample data is currently displayed for UI demonstration.
      </p>

    </div>
  );
}

export default Pprofile;
