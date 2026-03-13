import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export default function OTPVerification({ setUser }) {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(30);
    const location = useLocation();
    const navigate = useNavigate();
    const inputRefs = useRef([]);

    const phone = location.state?.phone;

    useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    if (!phone) {
        return <Navigate to="/login" />;
    }

    const handleChange = (index, e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length > 1) return; // Prevent pasting multiple chars

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-advance focuses
        if (value !== '' && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === 'Backspace') {
            if (otp[index] === '' && index > 0) {
                inputRefs.current[index - 1].focus();
                const newOtp = [...otp];
                newOtp[index - 1] = '';
                setOtp(newOtp);
            } else {
                const newOtp = [...otp];
                newOtp[index] = '';
                setOtp(newOtp);
            }
        }
    };

    const handleVerify = (e) => {
        e.preventDefault();
        const otpValue = otp.join('');
        if (otpValue.length === 6) {
            // Mock successful login -> Set User Data
            setUser({
                name: 'Maneesha R',
                phone: phone,
                email: 'maneesha@example.com',
                gender: 'Female',
                avatar: 'https://ui-avatars.com/api/?name=Maneesha+R&background=ea580c&color=fff'
            });
            // Redirect to Home (Marketplace)
            navigate('/home');
        }
    };

    const isComplete = otp.every(digit => digit !== '');

    return (
        <div className="flex-1 flex items-center justify-center p-4 py-12 md:py-24 bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="px-8 pt-8 pb-4 relative">
                    <button
                        onClick={() => navigate(-1)}
                        className="absolute left-6 top-8 text-gray-400 hover:text-gray-900 transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100">
                        <ShieldCheck size={32} className="text-green-500" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-2 text-center">Verify OTP</h2>
                    <p className="text-gray-500 text-center text-sm px-4">
                        We've sent a 6-digit verification code to
                        <br />
                        <span className="font-bold text-gray-800">+91 {phone.substring(0, 5)} {phone.substring(5)}</span>
                    </p>
                </div>

                <div className="px-8 pb-10">
                    <form onSubmit={handleVerify} className="space-y-8 mt-6">
                        <div className="flex justify-between gap-2 sm:gap-4">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={el => inputRefs.current[index] = el}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className={`w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold rounded-xl border-2 transition-all outline-none ${digit ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-gray-50 focus:border-orange-400 focus:bg-white'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={!isComplete}
                            className={`w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-bold text-lg transition-all shadow-sm ${isComplete
                                ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-600/20 hover:shadow-lg hover:-translate-y-0.5'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            Verify & Login <ArrowRight size={20} className={isComplete ? 'animate-pulse' : ''} />
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <p className="text-gray-500 mb-2">Didn't receive the code?</p>
                        {timer > 0 ? (
                            <p className="text-gray-400 font-medium">Resend OTP in 00:{timer.toString().padStart(2, '0')}</p>
                        ) : (
                            <button
                                onClick={() => setTimer(30)}
                                className="text-orange-600 font-bold hover:text-orange-700 hover:underline"
                            >
                                Resend OTP Now
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
