import React from 'react';
import { CheckCircle, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfilePromptModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    const handleGoToProfile = () => {
        navigate('/profile');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="profile-prompt-overlay" onClick={onClose}>
            <div className="profile-prompt-content" onClick={(e) => e.stopPropagation()}>
                <div className="profile-prompt-icon">
                    <CheckCircle size={64} />
                </div>

                <h2 className="profile-prompt-title">Welcome!</h2>
                <p className="profile-prompt-message">
                    Fill the information in your profile to book faster and enjoy a seamless experience
                </p>

                <div className="profile-prompt-buttons">
                    <button className="profile-prompt-btn profile-prompt-btn-primary" onClick={handleGoToProfile}>
                        <User size={20} />
                        Go to Profile
                    </button>
                    <button className="profile-prompt-btn profile-prompt-btn-outline" onClick={onClose}>
                        Later
                    </button>
                </div>

                <style>{`
                    .profile-prompt-overlay {
                        position: fixed;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: rgba(0, 0, 0, 0.5);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 10000;
                        padding: 1rem;
                    }

                    .profile-prompt-content {
                        background: white;
                        border-radius: 20px;
                        padding: 3rem 2rem;
                        max-width: 450px;
                        width: 100%;
                        text-align: center;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                        animation: scaleIn 0.3s ease;
                    }

                    @keyframes scaleIn {
                        from {
                            opacity: 0;
                            transform: scale(0.9);
                        }
                        to {
                            opacity: 1;
                            transform: scale(1);
                        }
                    }

                    .profile-prompt-icon {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 100px;
                        height: 100px;
                        background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
                        border-radius: 50%;
                        color: white;
                        margin-bottom: 1.5rem;
                    }

                    .profile-prompt-title {
                        font-size: 2rem;
                        font-weight: 700;
                        color: #2d3748;
                        margin-bottom: 1rem;
                    }

                    .profile-prompt-message {
                        font-size: 1.05rem;
                        color: #718096;
                        line-height: 1.6;
                        margin-bottom: 2rem;
                    }

                    .profile-prompt-buttons {
                        display: flex;
                        flex-direction: column;
                        gap: 1rem;
                    }

                    .profile-prompt-btn {
                        padding: 1rem 2rem;
                        border-radius: 12px;
                        font-size: 1rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;
                        border: none;
                        width: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 0.5rem;
                    }

                    .profile-prompt-btn-primary {
                        background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
                        color: white;
                    }

                    .profile-prompt-btn-primary:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 10px 20px rgba(27, 120, 206, 0.3);
                    }

                    .profile-prompt-btn-outline {
                        background: white;
                        color: #718096;
                        border: 2px solid #e2e8f0;
                    }

                    .profile-prompt-btn-outline:hover {
                        background: #f7fafc;
                        border-color: #cbd5e0;
                    }

                    @media (min-width: 640px) {
                        .profile-prompt-buttons {
                            flex-direction: row;
                        }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default ProfilePromptModal;
