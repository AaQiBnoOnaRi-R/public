import React, { useState, useEffect, useRef } from 'react';
import { X, Mail, Phone, Clock } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onSuccess }) => {
    const [emailOrPhone, setEmailOrPhone] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(120); // 2 minutes in seconds
    const [isVerifying, setIsVerifying] = useState(false);
    const [error, setError] = useState('');
    const [inputType, setInputType] = useState('phone'); // 'phone' or 'email'

    const otpRefs = useRef([]);

    // Timer countdown
    useEffect(() => {
        let interval;
        if (otpSent && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [otpSent, timer]);

    const handleSendOTP = () => {
        if (!emailOrPhone.trim()) {
            setError(inputType === 'email' ? 'Please enter your email address' : 'Please enter your phone number');
            return;
        }

        // Validate email format
        if (inputType === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailOrPhone)) {
                setError('Please enter a valid email address');
                return;
            }
        }

        // Validate phone number (only digits)
        if (inputType === 'phone') {
            if (!/^\d+$/.test(emailOrPhone)) {
                setError('Phone number should contain only digits');
                return;
            }
        }

        // Simulate OTP send
        setOtpSent(true);
        setTimer(120);
        setError('');
        console.log('OTP sent to:', emailOrPhone);
    };

    const handleInputChange = (e) => {
        const value = e.target.value;

        // If phone type, only allow numbers
        if (inputType === 'phone') {
            // Remove any non-digit characters
            const numbersOnly = value.replace(/\D/g, '');
            setEmailOrPhone(numbersOnly);
        } else {
            // For email, allow all characters
            setEmailOrPhone(value);
        }

        // Clear error when user starts typing
        if (error) setError('');
    };

    const handleOTPChange = (index, value) => {
        // Only allow numbers
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next field
        if (value && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    const handleVerifyOTP = () => {
        const otpValue = otp.join('');
        if (otpValue.length !== 6) {
            setError('Please enter complete 6-digit OTP');
            return;
        }

        setIsVerifying(true);

        // Simulate OTP verification
        setTimeout(() => {
            setIsVerifying(false);
            // For demo, accept any 6-digit OTP
            onSuccess();
            handleClose();
        }, 1000);
    };

    const handleResendOTP = () => {
        setTimer(120);
        setOtp(['', '', '', '', '', '']);
        setError('');
        console.log('OTP resent to:', emailOrPhone);
    };

    const handleChangeNumber = () => {
        setOtpSent(false);
        setTimer(120);
        setOtp(['', '', '', '', '', '']);
        setError('');
    };

    const handleClose = () => {
        setEmailOrPhone('');
        setOtpSent(false);
        setOtp(['', '', '', '', '', '']);
        setTimer(120);
        setError('');
        setInputType('phone');
        onClose();
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Determine if input is email or phone number
    const isEmail = (input) => {
        return input.includes('@');
    };

    const getChangeButtonText = () => {
        if (isEmail(emailOrPhone)) {
            return 'Change Email';
        } else {
            return 'Change Number';
        }
    };

    if (!isOpen) return null;

    return (
        <div className="auth-modal-overlay" onClick={handleClose}>
            <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="auth-modal-close" onClick={handleClose}>
                    <X size={24} />
                </button>

                <div className="auth-modal-header">
                    <h2>{otpSent ? 'Verify OTP' : 'Sign In'}</h2>
                    <p>{otpSent ? 'Enter the 6-digit code sent to your device' : 'Enter your email or phone number'}</p>
                </div>

                {!otpSent ? (
                    <div className="auth-modal-body">
                        {/* Email/Phone Toggle */}
                        <div className="input-type-toggle">
                            <button
                                className={`toggle-btn ${inputType === 'phone' ? 'active' : ''}`}
                                onClick={() => {
                                    setInputType('phone');
                                    setEmailOrPhone('');
                                    setError('');
                                }}
                                type="button"
                            >
                                <Phone size={18} />
                                Phone Number
                            </button>
                            <button
                                className={`toggle-btn ${inputType === 'email' ? 'active' : ''}`}
                                onClick={() => {
                                    setInputType('email');
                                    setEmailOrPhone('');
                                    setError('');
                                }}
                                type="button"
                            >
                                <Mail size={18} />
                                Email
                            </button>
                        </div>

                        <div className="auth-input-group">
                            <div className="auth-input-icon">
                                {inputType === 'email' ? <Mail size={20} /> : <Phone size={20} />}
                            </div>
                            <input
                                type="text"
                                className="auth-input"
                                placeholder={inputType === 'email' ? 'Enter your email address' : 'Enter your phone number'}
                                value={emailOrPhone}
                                onChange={handleInputChange}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendOTP()}
                            />
                        </div>
                        {error && <div className="auth-error">{error}</div>}
                        <button className="auth-btn auth-btn-primary" onClick={handleSendOTP}>
                            Send OTP
                        </button>
                    </div>
                ) : (
                    <div className="auth-modal-body">
                        <div className="auth-timer">
                            <Clock size={20} />
                            <span>{formatTime(timer)}</span>
                        </div>

                        <div className="otp-inputs">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => (otpRefs.current[index] = el)}
                                    type="text"
                                    maxLength="1"
                                    className="otp-input"
                                    value={digit}
                                    onChange={(e) => handleOTPChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    autoFocus={index === 0}
                                />
                            ))}
                        </div>

                        {error && <div className="auth-error">{error}</div>}

                        {/* Change Email/Number Link */}
                        <div className="change-number-wrapper">
                            <button className="change-number-btn" onClick={handleChangeNumber}>
                                {getChangeButtonText()}
                            </button>
                        </div>

                        <button
                            className="auth-btn auth-btn-primary"
                            onClick={handleVerifyOTP}
                            disabled={isVerifying}
                        >
                            {isVerifying ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        {timer === 0 && (
                            <button className="auth-btn auth-btn-outline" onClick={handleResendOTP}>
                                Resend OTP
                            </button>
                        )}
                    </div>
                )}

                <style>{`
                    .auth-modal-overlay {
                        position: fixed;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: rgba(0, 0, 0, 0.5);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 9999;
                        padding: 1rem;
                    }

                    .auth-modal-content {
                        background: white;
                        border-radius: 20px;
                        padding: 2rem;
                        max-width: 500px;
                        width: 100%;
                        position: relative;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                        animation: slideUp 0.3s ease;
                    }

                    @keyframes slideUp {
                        from {
                            opacity: 0;
                            transform: translateY(30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .auth-modal-close {
                        position: absolute;
                        top: 1rem;
                        right: 1rem;
                        background: none;
                        border: none;
                        cursor: pointer;
                        color: #718096;
                        transition: color 0.3s;
                    }

                    .auth-modal-close:hover {
                        color: #1B78CE;
                    }

                    .auth-modal-header {
                        text-align: center;
                        margin-bottom: 2rem;
                    }

                    .auth-modal-header h2 {
                        font-size: 1.75rem;
                        font-weight: 700;
                        color: #2d3748;
                        margin-bottom: 0.5rem;
                    }

                    .auth-modal-header p {
                        color: #718096;
                        font-size: 0.95rem;
                    }

                    .auth-modal-body {
                        display: flex;
                        flex-direction: column;
                        gap: 1.5rem;
                    }

                    .input-type-toggle {
                        display: flex;
                        gap: 0.75rem;
                        padding: 0.5rem;
                        background: #f7fafc;
                        border-radius: 12px;
                    }

                    .toggle-btn {
                        flex: 1;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 0.5rem;
                        padding: 0.75rem 1rem;
                        border: 2px solid transparent;
                        border-radius: 8px;
                        background: transparent;
                        color: #718096;
                        font-size: 0.95rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;
                    }

                    .toggle-btn:hover {
                        background: white;
                        color: #1B78CE;
                    }

                    .toggle-btn.active {
                        background: white;
                        color: #1B78CE;
                        border-color: #1B78CE;
                        box-shadow: 0 2px 8px rgba(27, 120, 206, 0.15);
                    }

                    .auth-input-group {
                        position: relative;
                    }

                    .auth-input-icon {
                        position: absolute;
                        left: 1rem;
                        top: 50%;
                        transform: translateY(-50%);
                        color: #718096;
                    }

                    .auth-input {
                        width: 100%;
                        padding: 1rem 1rem 1rem 3rem;
                        border: 2px solid #e2e8f0;
                        border-radius: 12px;
                        font-size: 1rem;
                        transition: all 0.3s;
                        outline: none;
                    }

                    .auth-input:focus {
                        border-color: #1B78CE;
                        box-shadow: 0 0 0 3px rgba(27, 120, 206, 0.1);
                    }

                    .auth-timer {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 0.5rem;
                        padding: 1rem;
                        background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
                        color: white;
                        border-radius: 12px;
                        font-size: 1.5rem;
                        font-weight: 700;
                    }

                    .otp-inputs {
                        display: flex;
                        gap: 0.75rem;
                        justify-content: center;
                    }

                    .otp-input {
                        width: 60px;
                        height: 60px;
                        text-align: center;
                        font-size: 1.5rem;
                        font-weight: 700;
                        border: 2px solid #e2e8f0;
                        border-radius: 12px;
                        outline: none;
                        transition: all 0.3s;
                    }

                    .otp-input:focus {
                        border-color: #1B78CE;
                        box-shadow: 0 0 0 3px rgba(27, 120, 206, 0.1);
                    }

                    .auth-error {
                        color: #ef4444;
                        font-size: 0.875rem;
                        text-align: center;
                    }

                    .auth-btn {
                        padding: 1rem 2rem;
                        border-radius: 12px;
                        font-size: 1rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;
                        border: none;
                        width: 100%;
                    }

                    .auth-btn-primary {
                        background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
                        color: white;
                    }

                    .auth-btn-primary:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 10px 20px rgba(27, 120, 206, 0.3);
                    }

                    .auth-btn-primary:disabled {
                        opacity: 0.6;
                        cursor: not-allowed;
                        transform: none;
                    }

                    .auth-btn-outline {
                        background: white;
                        color: #1B78CE;
                        border: 2px solid #1B78CE;
                    }

                    .auth-btn-outline:hover {
                        background: #f7fafc;
                    }

                    .change-number-wrapper {
                        text-align: center;
                    }

                    .change-number-btn {
                        background: none;
                        border: none;
                        color: #1B78CE;
                        font-size: 0.9rem;
                        cursor: pointer;
                        text-decoration: underline;
                        padding: 0.5rem;
                        transition: all 0.3s;
                    }

                    .change-number-btn:hover {
                        color: #1557a0;
                    }

                    @media (max-width: 640px) {
                        .otp-input {
                            width: 45px;
                            height: 45px;
                            font-size: 1.25rem;
                        }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default AuthModal;
