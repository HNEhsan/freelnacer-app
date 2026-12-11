import React, { useState } from "react";
import { TextFiled } from "../../components/ui/TextField";

export const SendOTPForm = (): React.ReactElement => {
    const [phoneNumber, setPhonenumber] = useState("")

    return (
        <>

            {/* Title */}
            <div className="mt-8">
                <p className="font-bold">
                    ورود یا ثبت نام در فریلنسر
                </p>
            </div>

            {/* Form */}
            <form className="flex flex-col justify-center py-4 px-2 space-y-2">
                <TextFiled
                    label="شماره موبایل خود را وارد نمایید."
                    name="phoneNumber"
                    value={phoneNumber}
                    onChange={(e) => setPhonenumber(e.target.value)}
                />
                <button className="btn btn--primary">ورود</button>
            </form>

            {/* Role and Policy */}
            <div className="mb-4">
                <p className="text-[12px] text-center">
                    ورود شما به معنای پذیرش شرایط حریم‌خصوصی است
                </p>
            </div>
        </>

    )
}