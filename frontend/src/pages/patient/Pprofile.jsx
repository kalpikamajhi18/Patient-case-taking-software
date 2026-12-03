function Pprofile() {
  const patient = {
    name: "Rahul Sharma",
    patientId: "PAT001",
    age: 24,
    gender: "Male",
    email: "rahul@gmail.com",
    phone: "+91 9876543210",
    bloodGroup: "O+",
    address: "Jabalpur, Madhya Pradesh",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Page Heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          My Profile
        </h2>
        <p className="text-gray-500 mt-1">
          View and manage your personal information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b">
          <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold">
            {patient.name.charAt(0)}
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-gray-800">
              {patient.name}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Patient ID: {patient.patientId}
            </p>
            <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              Active Patient
            </span>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-5">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-400">Full Name</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Patient ID</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.patientId}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Age</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.age} Years
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Gender</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.gender}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Email Address</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Phone Number</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.phone}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Blood Group</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.bloodGroup}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Address</p>
              <p className="font-medium text-gray-800 mt-1">
                {patient.address}
              </p>
            </div>
          </div>
        </div>

        {/* Edit Button */}
        <div className="mt-8 pt-5 border-t flex justify-end">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition"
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