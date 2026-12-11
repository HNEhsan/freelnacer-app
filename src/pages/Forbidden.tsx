
import React from "react";
import { Link } from "react-router";

export const Forbidden = (): React.ReactElement => {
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
                        <circle
                            cx="160"
                            cy="110"
                            r="95"
                            className="fill-secondary-100"
                        />

                        {/* Lock Body */}
                        <rect
                            x="103"
                            y="100"
                            width="114"
                            height="88"
                            rx="18"
                            className="fill-primary-200"
                        />

                        {/* Lock Shackle */}
                        <path
                            d="M128 100V78C128 60.327 142.327 46 160 46C177.673 46 192 60.327 192 78V100"
                            stroke="currentColor"
                            strokeWidth="12"
                            strokeLinecap="round"
                            className="text-primary-500"
                        />

                        {/* Keyhole */}
                        <circle
                            cx="160"
                            cy="135"
                            r="10"
                            className="fill-secondary-900"
                        />

                        <path
                            d="M155 143H165L169 162H151L155 143Z"
                            className="fill-secondary-900"
                        />

                        {/* Decorative Elements */}
                        <circle
                            cx="76"
                            cy="91"
                            r="7"
                            className="fill-primary-500"
                        />

                        <circle
                            cx="247"
                            cy="145"
                            r="6"
                            className="fill-primary-400"
                        />

                        <path
                            d="M77 160L87 150M235 58L245 48"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            className="text-primary-400"
                        />

                        <text
                            x="160"
                            y="211"
                            textAnchor="middle"
                            fontSize="18"
                            fontWeight="bold"
                            fill="currentColor"
                            className="text-primary-900"
                        >
                            Access Denied
                        </text>
                    </svg>
                </div>

                {/* Content */}
                <div className="space-y-3 mb-8">
                    <h1 className="text-6xl font-black text-primary-900">
                        403
                    </h1>

                    <h2 className="text-xl font-bold text-secondary-900">
                        دسترسی به این صفحه امکان‌پذیر نیست!
                    </h2>

                    <p className="text-sm leading-7 text-secondary-500">
                        شما مجوز لازم برای مشاهده این صفحه را ندارید.
                        در صورت نیاز، با مدیر سیستم تماس بگیرید.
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
                    خطای 403 | عدم دسترسی
                </p>

            </div>
        </div>
    );
};
