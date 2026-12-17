import React, { useState } from "react";
import OTPInput from "react-otp-input";

type CheckOTPFormProps = {
    phoneNumber: string
}

export const CheckOTPForm = ({ phoneNumber }: CheckOTPFormProps): React.ReactElement => {
    const [otp, setOtp] = useState("")
    return (
        <>
            {/* Title */}
            <div className="mt-8">
                <p className="font-bold">
                    کد تایید را وارد کنید
                </p>
            </div>

            {/* Form */}
            <form className="flex flex-col justify-center py-4 px-2 space-y-2">
                <p className="text-gray-400 text-sm">
                    کد تایید برای شماره {phoneNumber} پیامک شد
                </p>
                <OTPInput
                    numInputs={5}
                    value={otp}
                    onChange={setOtp}
                    renderSeparator={(index) => <span key={index}>-</span>}
                    inputType="number"
                    renderInput={(props, index) => (
                        <input
                            id={`${Number(index) + 1}`}
                            pattern="[0-9]*"
                            maxLength={1}
                            {...props}
                        />
                    )}
                    containerStyle="flex flex-row-reverse items-center justify-center"
                    inputStyle={{
                        width: "2.5rem",
                        border: "1px solid rgb(var(--color-primary-100))",
                        borderRadius: "0.5rem",
                        padding: "0.5rem",
                        textAlign: "center",
                    }}
                />
                <button className="btn btn--primary">ورود</button>
            </form>

            {/* Send Again */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-primary-600 hover:cursor-pointer hover:text-primary-900">
                    دریافت مجدد کد
                </p>
                <div className="flex items-center justify-between gap-1 text-sm text-gray-400">
                    <span className="font-bold">120</span>
                    <p>ثانیه</p>
                </div>
            </div>
        </>
    )
}