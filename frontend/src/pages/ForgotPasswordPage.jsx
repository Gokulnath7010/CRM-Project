import {
    useState,
} from "react";

import api from "../api/axios";

import "../styles/ForgotPassword.css";

function ForgotPasswordPage() {

    const [email, setEmail] =
        useState("");

    const [otp, setOtp] =
        useState("");

    const [step, setStep] =
        useState(1);

    const [message, setMessage] =
        useState("");

    const sendOTP = async () => {

        try {

            await api.post(

                "auth/forgot-password/",

                { email }
            );

            setStep(2);

            setMessage(
                "OTP sent successfully"
            );

        } catch (error) {

            console.log(error);
        }
    };

    const verifyOTP = async () => {

        try {

            await api.post(

                "auth/verify-otp/",

                {
                    email,
                    otp,
                }
            );

            setMessage(
                "OTP verified successfully"
            );

        } catch (error) {

            setMessage(
                "Invalid OTP"
            );
        }
    };

    return (

        <div className="forgot-page">

            <div className="forgot-card">

                <h1>
                    Forgot Password
                </h1>

                {
                    step === 1 ? (

                        <>

                            <input
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }
                            />

                            <button
                                onClick={sendOTP}
                            >
                                Send OTP
                            </button>

                        </>

                    ) : (

                        <>

                            <input
                                type="text"
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) =>
                                    setOtp(
                                        e.target.value
                                    )
                                }
                            />

                            <button
                                onClick={verifyOTP}
                            >
                                Verify OTP
                            </button>

                        </>

                    )
                }

                <p>
                    {message}
                </p>

            </div>

        </div>
    );
}

export default ForgotPasswordPage;