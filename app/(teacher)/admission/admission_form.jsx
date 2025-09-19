"use client"

import { useForm } from "react-hook-form"
import { useState } from "react"

const classLevels = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"]
const subjects = ["Math", "Physics", "Chemistry", "Biology", "English", "ICT"]

export default function AdmissionForm() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      classLevel: "",
      address: "",
      subjects: [],
      fatherName: "",
      fatherPhone: "",
      motherName: "",
      motherNumber: "",
      college: "",
    },
  })

  const [isLoading, setIsLoading] = useState(false)
  const selectedSubjects = watch("subjects", [])

  const [colleges, setColleges] = useState([
    "Pabna college",
    "Govt. Edward college",
    "Pabna ISLAMIA DEGREE COLLEGE",
    "Professor Boyen Uddin college",
    "Adarsha Womens college",
    "Basher Bada college",
    "Chatmohar college",
    "Govt. Shaheed Bulbul college",
    "Paksey Railway college",
    "Par Khidirpur college",
    "Salimpur Degree college",
    "Alhaj Ahed Ali Biswash college",
    "Alhaz Shamsur Rahaman Model college",
    "Ataikula Ma Khatun college",
    "Atghoria college",
    "Bera College",
    "Beruan Womens college",
    "Betun Brilahiri Bari School & college",
    "Chalan Bil Adarsha college",
    "Chhaikola Degree college",
    "City college Pabna",
    "Dashuria college",
    "Khatib Abdul Zahid School & college",
    "Pabna College (Day-Night)"
  ])

  const [newCollege, setNewCollege] = useState("")
  const selectedCollege = watch("college")

  const handleAddCollege = (e) => {
    e.preventDefault()
    if (newCollege.trim() !== "" && !colleges.includes(newCollege)) {
      setColleges([...colleges, newCollege])
      setValue("college", newCollege)
      setNewCollege("")
    }
  }

  const onSubmit = (data) => {
    setIsLoading(true)
    console.log("Form Data:", data)
    setTimeout(() => {
      setIsLoading(false)
      alert("Application submitted successfully!")
    }, 1500)
  }

  const handleSubjectChange = (subject, checked) => {
    const current = watch("subjects") || []
    if (checked) {
      if (current.length < 5) setValue("subjects", [...current, subject])
    } else {
      setValue(
        "subjects",
        current.filter((s) => s !== subject)
      )
    }
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Admission Application</h2>
          <p className="text-lg text-gray-600">
            Fill out the form below to apply for admission to our coaching program
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input
                  type="text"
                  {...register("fullName", { required: "Full name is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="Enter Student name"
                />
                {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  type="email"
                  {...register("email", { required: "Email is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="student@email.com"
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
              </div>
            </div>

            {/* Parent Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Father's Name *</label>
                <input
                  type="text"
                  {...register("fatherName", { required: "Father's name is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="Student Father name"
                />
                {errors.fatherName && <p className="text-sm text-red-500">{errors.fatherName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Father's Phone *</label>
                <input
                  type="text"
                  {...register("fatherPhone", { required: "Father's phone number is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="+880 1234-567890"
                />
                {errors.fatherPhone && <p className="text-sm text-red-500">{errors.fatherPhone.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Mother's Name *</label>
                <input
                  type="text"
                  {...register("motherName", { required: "Mother's name is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="Student Mother Name"
                />
                {errors.motherName && <p className="text-sm text-red-500">{errors.motherName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Mother's Number *</label>
                <input
                  type="text"
                  {...register("motherNumber", { required: "Mother's number is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="+880 1234-567890"
                />
                {errors.motherNumber && <p className="text-sm text-red-500">{errors.motherNumber.message}</p>}
              </div>
            </div>

            {/* Contact & Class */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Phone *</label>
                <input
                  type="text"
                  {...register("phone", { required: "Phone number is required" })}
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="+880 1234-567890"
                />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Class Level *</label>
                <select
                  {...register("classLevel", { required: "Class level is required" })}
                  className="w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select your class</option>
                  {classLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
                {errors.classLevel && <p className="text-sm text-red-500">{errors.classLevel.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <textarea
                {...register("address")}
                rows={3}
                className="w-full border rounded-md px-3 py-2"
                placeholder="Enter your full address"
              />
            </div>

            {/* Subject Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Subjects of Interest * (Max 5)</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {subjects.map((subject) => {
                  const isSelected = selectedSubjects.includes(subject)
                  return (
                    <label key={subject} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSubjectChange(subject, e.target.checked)}
                        disabled={!isSelected && selectedSubjects.length >= 5}
                      />
                      <span>{subject}</span>
                    </label>
                  )
                })}
              </div>
              <p className="text-xs text-gray-500">Selected: {selectedSubjects.length}/5</p>
              {errors.subjects && <p className="text-sm text-red-500">{errors.subjects.message}</p>}
            </div>

            {/* College Selection */}
            <div className="p-6 border rounded-md">
              <h2 className="text-2xl font-bold mb-4">Select Your College *</h2>

              <select
                {...register("college", { required: "College selection is required" })}
                onChange={(e) => setValue("college", e.target.value)}
                value={selectedCollege}
                className="w-full border rounded p-2 mb-4"
              >
                <option value="">-- Select a College --</option>
                {colleges.map((college, index) => (
                  <option key={index} value={college}>
                    {college}
                  </option>
                ))}
                <option value="other">Other (Not Listed)</option>
              </select>
              {errors.college && <p className="text-sm text-red-500">{errors.college.message}</p>}

              {/* Show input if 'Other' is chosen */}
              {selectedCollege === "other" && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={newCollege}
                    onChange={(e) => setNewCollege(e.target.value)}
                    placeholder="Enter new college name"
                    className="border p-2 flex-1 rounded"
                  />
                  <button
                    onClick={handleAddCollege}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    Add
                  </button>
                </div>
              )}

              {/* Selected College */}
              {selectedCollege && selectedCollege !== "other" && (
                <p className="mt-4 text-green-600 font-medium">
                  Selected College: {selectedCollege}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700"
            >
              {isLoading ? "Submitting..." : "Submit Application"}
            </button>

            <p className="text-xs text-gray-500 text-center">
              By submitting this form, you agree to our terms and conditions.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
