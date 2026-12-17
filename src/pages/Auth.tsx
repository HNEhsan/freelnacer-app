import type React from "react"
import { SendOTPForm } from "../features/authentication/SendOTPForm"
import { CheckOTPForm } from "../features/authentication/CheckOTPForm"

export const Auth = (): React.ReactElement => {
    return (
        <div className="xl:max-w-xl flex flex-col items-center justify-center mx-auto h-screen overflow-y-hidden -mt-16 md:mt-0">
            <div className="flex flex-col items-center justify-center mx-auto">
                <div className="w-full md:w-80 border border-blue-100 rounded-2xl shadow-lg shadow-primary-500 p-4 space-y-2">

                    {/* Header */}
                    <div className="text-center flex items-center justify-center mx-auto font-bold text-3xl m-4 mb-10">
                        <h1 className="text-primary-900">فریلنسر</h1>
                        <span>💻</span>
                    </div>

                    <SendOTPForm />

                    <CheckOTPForm phoneNumber="32232" />

                </div>
            </div>
        </div >
    )
}