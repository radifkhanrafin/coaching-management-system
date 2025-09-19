"use client"

import { useForm } from "react-hook-form"

const LoginComponent = () => {
    const { register, handleSubmit } = useForm()
    const onSubmit = (data) => {
        console.log(data)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login </h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">


                    {/* Role Select */}
                    

                    {/* Student id Input */}
                    <div className="flex flex-col">
                        <label htmlFor="studentId" className="text-gray-700 font-medium mb-1">
                            Enter Your email
                        </label>
                        <input
                            id="studentId"
                            {...register("studentId")}
                            placeholder="Enter your "
                            className="px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* password Input */}
                    <div className="flex flex-col">
                        <label htmlFor="firstName" className="text-gray-700 font-medium mb-1">
                            First Name
                        </label>
                        <input
                            id="firstName"
                            {...register("firstName")}
                            placeholder="Enter your first name"
                            className="px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                        Submit
                    </button>
                </form>
                <p className="text-sm text-gray-500 text-center mt-4">
                    Don't have an account? <span className="text-blue-600 font-medium">Sign up</span>
                </p>
            </div>
        </div>
    )
}

export default LoginComponent
