import { http } from "./httpService"

export const getOTP = (phoneNumber: string) => {
    return http.post("/user/get-otp", phoneNumber)
}

export const checkOTP = (otpCode: string) => {
    return http.post("/user/check-otp", otpCode)
}