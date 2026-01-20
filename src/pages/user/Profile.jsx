import React, { useState } from "react";
import { User, FileText, Edit2, Save, X, Plus, Mail, Phone, MapPin, Globe, Upload, Image } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Profile = () => {
    const [userData, setUserData] = useState({
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@gmail.com",
        phone: "+92 300 1234567",
        address: "123 Main Street, Block A",
        city: "Karachi",
        country: "Pakistan",
    });

    const [passportData, setPassportData] = useState([]);

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isEditingPassport, setIsEditingPassport] = useState(false);
    const [editingPassportId, setEditingPassportId] = useState(null);
    const [tempUserData, setTempUserData] = useState({ ...userData });
    const [tempPassportData, setTempPassportData] = useState({});
    const [passportImages, setPassportImages] = useState({});
    const [passportImagePreviews, setPassportImagePreviews] = useState({});
    const [success, setSuccess] = useState("");

    const handleEditProfile = () => {
        setTempUserData({ ...userData });
        setIsEditingProfile(true);
    };

    const handleSaveProfile = () => {
        setUserData(tempUserData);
        setIsEditingProfile(false);
        setSuccess("Profile updated successfully!");
        setTimeout(() => setSuccess(""), 3000);
    };

    const handleCancelProfile = () => {
        setTempUserData({ ...userData });
        setIsEditingProfile(false);
    };

    const handleAddPassport = () => {
        setTempPassportData({
            firstName: "",
            lastName: "",
            passportNumber: "",
            gender: "",
            dateOfBirth: "",
            issueDate: "",
            expiryDate: "",
            placeOfBirth: "",
            nationality: "",
        });
        setEditingPassportId(null);
        setIsEditingPassport(true);
    };

    const handleEditPassport = (passport) => {
        setTempPassportData({ ...passport });
        setEditingPassportId(passport.id);
        setIsEditingPassport(true);
    };

    const handleSavePassport = () => {
        if (editingPassportId) {
            // Update existing passport
            setPassportData(passportData.map(p =>
                p.id === editingPassportId ? { ...tempPassportData, id: editingPassportId } : p
            ));
        } else {
            // Add new passport
            const newPassport = {
                ...tempPassportData,
                id: Date.now(), // Simple ID generation
            };
            setPassportData([...passportData, newPassport]);
        }
        setIsEditingPassport(false);
        setEditingPassportId(null);
        setSuccess("Passport information saved successfully!");
        setTimeout(() => setSuccess(""), 3000);
    };

    const handleCancelPassport = () => {
        setTempPassportData({});
        setIsEditingPassport(false);
        setEditingPassportId(null);
    };

    const handleDeletePassport = (passportId) => {
        if (window.confirm("Are you sure you want to delete this passport?")) {
            setPassportData(passportData.filter(p => p.id !== passportId));
            // Remove associated image
            const newImages = { ...passportImages };
            const newPreviews = { ...passportImagePreviews };
            delete newImages[passportId];
            delete newPreviews[passportId];
            setPassportImages(newImages);
            setPassportImagePreviews(newPreviews);
            setSuccess("Passport deleted successfully!");
            setTimeout(() => setSuccess(""), 3000);
        }
    };

    const handleImageUpload = (e, passportId) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPassportImages({ ...passportImages, [passportId || 'temp']: file });
                setPassportImagePreviews({ ...passportImagePreviews, [passportId || 'temp']: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div style={{ fontFamily: "Poppins, sans-serif", background: "#f8f9fa", minHeight: "100vh" }}>
            <Navbar />

            <div className="container py-5" style={{ marginTop: "80px", maxWidth: "1000px" }}>
                <style>{`
          .profile-header {
            text-align: center;
            margin-bottom: 3rem;
            color: #2d3748;
          }
          
          .profile-header h1 {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
          }
          
          .profile-header p {
            font-size: 1.1rem;
            color: #718096;
          }
          
          .profile-card {
            background: white;
            border-radius: 20px;
            padding: 2.5rem;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          }
          
          .section-divider {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 3rem 0 2rem 0;
            padding-bottom: 1rem;
            border-bottom: 2px solid #e2e8f0;
          }
          
          .section-icon {
            width: 45px;
            height: 45px;
            border-radius: 12px;
            background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            box-shadow: 0 4px 15px rgba(27, 120, 206, 0.3);
          }
          
          .section-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: #2d3748;
            margin: 0;
            flex: 1;
          }
          
          .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
          }
          
          .info-item {
            background: #f7fafc;
            padding: 1.25rem;
            border-left: 4px solid #1B78CE;
            animation: slideInFromLeft 0.6s ease-out forwards;
            opacity: 0;
          }
          
          @keyframes slideInFromLeft {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          .info-item:nth-child(1) { animation-delay: 0.1s; }
          .info-item:nth-child(2) { animation-delay: 0.2s; }
          .info-item:nth-child(3) { animation-delay: 0.3s; }
          .info-item:nth-child(4) { animation-delay: 0.4s; }
          .info-item:nth-child(5) { animation-delay: 0.5s; }
          .info-item:nth-child(6) { animation-delay: 0.6s; }
          .info-item:nth-child(7) { animation-delay: 0.7s; }
          
          .info-label {
            font-size: 0.85rem;
            font-weight: 600;
            color: #718096;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 6px;
          }
          
          .info-value {
            font-size: 1.05rem;
            color: #2d3748;
            font-weight: 500;
          }
          
          .modern-input-group {
            position: relative;
            margin-bottom: 1.5rem;
            animation: fadeInUp 0.5s ease-out forwards;
            opacity: 0;
          }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .modern-input-group:nth-child(1) { animation-delay: 0.05s; }
          .modern-input-group:nth-child(2) { animation-delay: 0.1s; }
          .modern-input-group:nth-child(3) { animation-delay: 0.15s; }
          .modern-input-group:nth-child(4) { animation-delay: 0.2s; }
          .modern-input-group:nth-child(5) { animation-delay: 0.25s; }
          .modern-input-group:nth-child(6) { animation-delay: 0.3s; }
          .modern-input-group:nth-child(7) { animation-delay: 0.35s; }
          
          .modern-input, .modern-select {
            width: 100%;
            padding: 14px 16px;
            font-size: 15px;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            outline: none;
            background: #f7fafc;
            transition: all 0.3s ease;
          }
          
          .modern-input:focus, .modern-select:focus {
            border-color: #1B78CE;
            background: white;
            box-shadow: 0 0 0 3px rgba(27, 120, 206, 0.1);
          }
          
          .modern-input::placeholder {
            color: transparent;
          }
          
          .modern-label {
            position: absolute;
            left: 16px;
            top: 15px;
            font-size: 15px;
            color: #718096;
            pointer-events: none;
            transition: all 0.3s ease;
            background: transparent;
            padding: 0 4px;
          }
          
          .modern-input:focus + .modern-label,
          .modern-input:not(:placeholder-shown) + .modern-label {
            top: -10px;
            left: 12px;
            font-size: 12px;
            color: #1B78CE;
            background: white;
            font-weight: 600;
          }
          
          .modern-select + .modern-label {
            top: -10px;
            left: 12px;
            font-size: 12px;
            color: #1B78CE;
            background: white;
            font-weight: 600;
          }
          
          .btn-action {
            padding: 12px 28px;
            border: none;
            border-radius: 12px;
            font-weight: 600;
            font-size: 15px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
          }
          
          .btn-primary {
            // background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
            color: white;
            // box-shadow: 0 4px 15px rgba(27, 120, 206, 0.4);
          }
          
          .btn-primary:hover {
            transform: translateY(-2px);
            // box-shadow: 0 6px 20px rgba(27, 120, 206, 0.5);
          }
          
          .btn-secondary {
            background: #718096;
            color: white;
          }
          
          .btn-secondary:hover {
            background: #4a5568;
          }
          
          .btn-outline {
            background: white;
            border: 2px solid #1B78CE;
            color: #1B78CE;
          }
          
          .btn-outline:hover {
            background: #1B78CE;
            color: white;
          }
          
          .no-data-card {
            text-align: center;
            padding: 3rem 2rem;
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border-radius: 16px;
            border: 2px dashed #cbd5e0;
            margin-top: 1rem;
          }
          
          .no-data-icon {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            opacity: 0.4;
          }
          
          .no-data-text {
            font-size: 1.1rem;
            color: #4a5568;
            margin-bottom: 1.5rem;
            font-weight: 500;
          }
          
          .image-upload-container {
            margin-top: 1.5rem;
            padding: 2rem;
            border: 2px dashed #cbd5e0;
            border-radius: 12px;
            text-align: center;
            background: #f7fafc;
            cursor: pointer;
            transition: all 0.3s ease;
          }
          
          .image-upload-container:hover {
            border-color: #1B78CE;
            background: #edf2f7;
          }
          
          .image-upload-container input[type="file"] {
            display: none;
          }
          
          .image-preview {
            margin-top: 1rem;
            max-width: 300px;
            max-height: 300px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          .upload-icon {
            font-size: 3rem;
            color: #1B78CE;
            margin-bottom: 1rem;
          }
          
          .upload-text {
            color: #718096;
            font-size: 0.95rem;
            margin-top: 0.5rem;
          }
          
          .passports-container {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            margin-top: 1rem;
          }
          
          .passport-card {
            background: white;
            border: 2px solid #e2e8f0;
            border-radius: 16px;
            padding: 1.5rem;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
          }
          
          .passport-card:hover {
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
            border-color: #1B78CE;
          }
          
          .passport-card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #e2e8f0;
          }
          
          .passport-title {
            font-size: 1.1rem;
            font-weight: 700;
            color: #1B78CE;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }
          
          .passport-actions {
            display: flex;
            gap: 0.5rem;
          }
          
          .btn-sm {
            padding: 0.5rem 1rem;
            font-size: 0.875rem;
          }
          
          .btn-danger {
            background: #ef4444a4;
            color: white;
            border: 2px solid #ef4444a4;
          }
          
          .btn-danger:hover {
            background: #dc2626;
            border-color: #dc2626;
          }
          
          .passport-image-display {
            margin-top: 1.5rem;
            text-align: center;
          }
        `}</style>

                {/* Profile Header */}
                <div className="profile-header">
                    <h1>My Profile</h1>
                    <p>Manage your personal information and passport details</p>
                </div>

                {success && (
                    <div className="alert alert-success mb-4" role="alert" style={{ borderRadius: "12px" }}>
                        {success}
                    </div>
                )}

                {/* Single Combined Card */}
                <div className="profile-card">
                    {/* Personal Information Section */}
                    <div className="section-divider">
                        <div className="section-icon">
                            <User size={24} />
                        </div>
                        <h2 className="section-title">Personal Information</h2>
                        {!isEditingProfile && (
                            <button className="btn-action btn-outline" onClick={handleEditProfile}>
                                <Edit2 size={18} />
                                Edit
                            </button>
                        )}
                    </div>

                    {!isEditingProfile ? (
                        <div className="info-grid">
                            <div className="info-item">
                                <div className="info-label">
                                    <User size={14} /> First Name
                                </div>
                                <div className="info-value">{userData.firstName}</div>
                            </div>
                            <div className="info-item">
                                <div className="info-label">
                                    <User size={14} /> Last Name
                                </div>
                                <div className="info-value">{userData.lastName}</div>
                            </div>
                            <div className="info-item">
                                <div className="info-label">
                                    <Mail size={14} /> Email
                                </div>
                                <div className="info-value">{userData.email}</div>
                            </div>
                            <div className="info-item">
                                <div className="info-label">
                                    <Phone size={14} /> Phone
                                </div>
                                <div className="info-value">{userData.phone}</div>
                            </div>
                            <div className="info-item">
                                <div className="info-label">
                                    <MapPin size={14} /> Address
                                </div>
                                <div className="info-value">{userData.address}</div>
                            </div>
                            <div className="info-item">
                                <div className="info-label">
                                    <MapPin size={14} /> City
                                </div>
                                <div className="info-value">{userData.city}</div>
                            </div>
                            <div className="info-item">
                                <div className="info-label">
                                    <Globe size={14} /> Country
                                </div>
                                <div className="info-value">{userData.country}</div>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempUserData.firstName}
                                            onChange={(e) => setTempUserData({ ...tempUserData, firstName: e.target.value })}
                                            placeholder="John"
                                            id="firstName"
                                        />
                                        <label htmlFor="firstName" className="modern-label">First Name</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempUserData.lastName}
                                            onChange={(e) => setTempUserData({ ...tempUserData, lastName: e.target.value })}
                                            placeholder="Doe"
                                            id="lastName"
                                        />
                                        <label htmlFor="lastName" className="modern-label">Last Name</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="email"
                                            className="modern-input"
                                            value={tempUserData.email}
                                            onChange={(e) => setTempUserData({ ...tempUserData, email: e.target.value })}
                                            placeholder="email"
                                            id="email"
                                        />
                                        <label htmlFor="email" className="modern-label">Email</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="tel"
                                            className="modern-input"
                                            value={tempUserData.phone}
                                            onChange={(e) => setTempUserData({ ...tempUserData, phone: e.target.value })}
                                            placeholder="phone"
                                            id="phone"
                                        />
                                        <label htmlFor="phone" className="modern-label">Phone</label>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempUserData.address}
                                            onChange={(e) => setTempUserData({ ...tempUserData, address: e.target.value })}
                                            placeholder="Address"
                                            id="address"
                                        />
                                        <label htmlFor="address" className="modern-label">Address</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempUserData.city}
                                            onChange={(e) => setTempUserData({ ...tempUserData, city: e.target.value })}
                                            placeholder="City"
                                            id="city"
                                        />
                                        <label htmlFor="city" className="modern-label">City</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempUserData.country}
                                            onChange={(e) => setTempUserData({ ...tempUserData, country: e.target.value })}
                                            placeholder="Country"
                                            id="country"
                                        />
                                        <label htmlFor="country" className="modern-label">Country</label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex justify-content-end gap-2 mt-3">
                                <button className="btn-action btn-secondary" onClick={handleCancelProfile}>
                                    <X size={18} />
                                    Cancel
                                </button>
                                <button className="btn-action btn-primary" onClick={handleSaveProfile}>
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Passport Information Section */}
                    <div className="section-divider">
                        <div className="section-icon">
                            <FileText size={24} />
                        </div>
                        <h2 className="section-title">Passport Information</h2>
                    </div>

                    <div className="section-header">
                        {!isEditingPassport && (
                            <button className="btn-action btn-primary" onClick={handleAddPassport}>
                                <Plus size={18} />
                                Add Passport
                            </button>
                        )}
                    </div>

                    {passportData.length === 0 && !isEditingPassport ? (
                        <div className="no-data-card">
                            <div className="no-data-icon">🛂</div>
                            <div className="no-data-text">No passport information added yet</div>
                            <button className="btn-action btn-primary" onClick={handleAddPassport} style={{ margin: "0 auto" }}>
                                <Plus size={18} />
                                Add Passport Information
                            </button>
                        </div>
                    ) : !isEditingPassport ? (
                        <div className="passports-container">
                            {passportData.map((passport, index) => (
                                <div key={passport.id} className="passport-card">
                                    <div className="passport-card-header">
                                        <h3 className="passport-title">
                                            <FileText size={18} />
                                            Passport #{index + 1} - {passport.passportNumber}
                                        </h3>
                                        <div className="passport-actions">
                                            <button className="btn-action btn-outline btn-sm" onClick={() => handleEditPassport(passport)}>
                                                <Edit2 size={16} />
                                                Edit
                                            </button>
                                            <button className="btn-action btn-danger btn-sm" onClick={() => handleDeletePassport(passport.id)}>
                                                <X size={16} />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                    <div className="info-grid">
                                        <div className="info-item">
                                            <div className="info-label">
                                                <User size={14} /> First Name
                                            </div>
                                            <div className="info-value">{passport.firstName}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">
                                                <User size={14} /> Last Name
                                            </div>
                                            <div className="info-value">{passport.lastName}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">
                                                <FileText size={14} /> Passport Number
                                            </div>
                                            <div className="info-value">{passport.passportNumber}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">
                                                <User size={14} /> Gender
                                            </div>
                                            <div className="info-value">{passport.gender}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">Date of Birth</div>
                                            <div className="info-value">{passport.dateOfBirth}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">Issue Date</div>
                                            <div className="info-value">{passport.issueDate}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">Expiry Date</div>
                                            <div className="info-value">{passport.expiryDate}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">
                                                <MapPin size={14} /> Place of Birth
                                            </div>
                                            <div className="info-value">{passport.placeOfBirth}</div>
                                        </div>
                                        <div className="info-item">
                                            <div className="info-label">
                                                <Globe size={14} /> Nationality
                                            </div>
                                            <div className="info-value">{passport.nationality}</div>
                                        </div>
                                    </div>
                                    {passportImagePreviews[passport.id] && (
                                        <div className="passport-image-display">
                                            <img src={passportImagePreviews[passport.id]} alt="Passport" className="image-preview" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempPassportData.firstName}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, firstName: e.target.value })}
                                            placeholder="John"
                                            id="firstName"
                                        />
                                        <label htmlFor="firstName" className="modern-label">First Name</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempPassportData.lastName}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, lastName: e.target.value })}
                                            placeholder="Doe"
                                            id="lastName"
                                        />
                                        <label htmlFor="lastName" className="modern-label">Last Name</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempPassportData.passportNumber}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, passportNumber: e.target.value })}
                                            placeholder="AB1234567"
                                            id="passportNumber"
                                        />
                                        <label htmlFor="passportNumber" className="modern-label">Passport Number</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <select
                                            className="modern-select"
                                            value={tempPassportData.gender}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, gender: e.target.value })}
                                            id="gender"
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                        </select>
                                        <label htmlFor="gender" className="modern-label">Gender</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="date"
                                            className="modern-input"
                                            value={tempPassportData.dateOfBirth}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, dateOfBirth: e.target.value })}
                                            id="dateOfBirth"
                                        />
                                        <label htmlFor="dateOfBirth" className="modern-label">Date of Birth</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="date"
                                            className="modern-input"
                                            value={tempPassportData.issueDate}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, issueDate: e.target.value })}
                                            id="issueDate"
                                        />
                                        <label htmlFor="issueDate" className="modern-label">Issue Date</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="date"
                                            className="modern-input"
                                            value={tempPassportData.expiryDate}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, expiryDate: e.target.value })}
                                            id="expiryDate"
                                        />
                                        <label htmlFor="expiryDate" className="modern-label">Expiry Date</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempPassportData.placeOfBirth}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, placeOfBirth: e.target.value })}
                                            placeholder="Karachi"
                                            id="placeOfBirth"
                                        />
                                        <label htmlFor="placeOfBirth" className="modern-label">Place of Birth</label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="modern-input-group">
                                        <input
                                            type="text"
                                            className="modern-input"
                                            value={tempPassportData.nationality}
                                            onChange={(e) => setTempPassportData({ ...tempPassportData, nationality: e.target.value })}
                                            placeholder="Pakistani"
                                            id="nationality"
                                        />
                                        <label htmlFor="nationality" className="modern-label">Nationality</label>
                                    </div>
                                </div>
                            </div>

                            {/* Passport Image Upload */}
                            <div className="col-12 mt-3">
                                <label className="image-upload-container" htmlFor="passportImageUpload">
                                    <input
                                        type="file"
                                        id="passportImageUpload"
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload(e, editingPassportId || 'temp')}
                                    />
                                    {passportImagePreviews[editingPassportId || 'temp'] ? (
                                        <div>
                                            <img src={passportImagePreviews[editingPassportId || 'temp']} alt="Passport" className="image-preview" />
                                            <p className="upload-text mt-2">Click to change image</p>
                                        </div>
                                    ) : (
                                        <div>
                                            <Upload size={48} className="upload-icon" />
                                            <p className="upload-text">Click to upload passport image</p>
                                        </div>
                                    )}
                                    <p className="upload-text" style={{ fontSize: "0.85rem", opacity: 0.7 }}>JPG, PNG or PDF (Max 5MB)</p>
                                </label>
                            </div>

                            <div className="d-flex justify-content-end gap-2 mt-3">
                                <button className="btn-action btn-secondary" onClick={handleCancelPassport}>
                                    <X size={18} />
                                    Cancel
                                </button>
                                <button className="btn-action btn-primary" onClick={handleSavePassport}>
                                    <Save size={18} />
                                    Save Passport Info
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
};
export default Profile;
