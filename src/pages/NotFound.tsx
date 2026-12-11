
import React from "react";
import { Link } from "react-router";

export const NotFound = (): React.ReactElement => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-secondary-50">
            <div className="w-full max-w-md flex flex-col items-center text-center">

                {/* Illustration */}
                <div className="relative mb-8">
                    <div className="absolute inset-0 bg-primary-200/30 blur-3xl rounded-full" />
                    <svg
                        viewBox="0 0 320 220"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="relative w-72 max-w-full"
                    >
                        <circle cx="160" cy="110" r="95" fill="currentColor" className="text-secondary-100" />

                        <path
                            d="M82 75L104 44L126 75M194 75L216 44L238 75"
                            stroke="currentColor"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-secondary-300"
                        />

                        <rect
                            x="91"
                            y="68"
                            width="138"
                            height="112"
                            rx="42"
                            fill="currentColor"
                            className="text-primary-200"
                        />

                        <circle cx="137" cy="115" r="7" fill="currentColor" className="text-secondary-900" />
                        <circle cx="183" cy="115" r="7" fill="currentColor" className="text-secondary-900" />

                        <path
                            d="M145 145C153 136 167 136 175 145"
                            stroke="currentColor"
                            strokeWidth="5"
                            strokeLinecap="round"
                            className="text-secondary-900"
                        />

                        <circle cx="72" cy="105" r="8" fill="currentColor" className="text-primary-500" />
                        <circle cx="251" cy="137" r="6" fill="currentColor" className="text-primary-500" />

                        <path
                            d="M70 177L80 167M245 55L255 45"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            className="text-primary-400"
                        />

                        <text
                            x="160"
                            y="207"
                            textAnchor="middle"
                            fontSize="18"
                            fontWeight="bold"
                            fill="currentColor"
                            className="text-primary-900"
                        >
                            Oops!
                        </text>
                    </svg>
                </div>

                {/* Content */}
                <div className="space-y-3 mb-8">
                    <h1 className="text-6xl font-black text-primary-900">
                        404
                    </h1>

                    <h2 className="text-xl font-bold text-secondary-900">
                        صفحه مورد نظر پیدا نشد!
                    </h2>

                    <p className="text-sm leading-7 text-secondary-500">
                        متأسفانه صفحه‌ای که دنبالش هستید وجود ندارد
                        یا ممکن است آدرس آن تغییر کرده باشد.
                    </p>
                </div>

                {/* Actions */}
                <div className="w-full flex flex-col sm:flex-row gap-3">
                    <Link
                        to="/"
                        className="btn btn--primary flex-1 text-center"
                    >
                        بازگشت به صفحه اصلی
                    </Link>

                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="btn btn--outline flex-1 py-3"
                    >
                        بازگشت به صفحه قبل
                    </button>
                </div>

                {/* Footer */}
                <p className="mt-10 text-xs text-secondary-400">
                    خطای 404 | صفحه مورد نظر در دسترس نیست
                </p>

            </div>
        </div>
    );
};
