import React, { useState, useRef, useEffect } from 'react';
import { Plane, Hotel, MapPin, Calendar, Users, Search, ArrowRightLeft, ChevronDown, Minus, Plus } from 'lucide-react';

const HeroBooking = () => {
    const [activeTab, setActiveTab] = useState('flights');
    const [flightType, setFlightType] = useState('roundTrip'); // roundTrip, oneWay, multiCity
    const [showPassengersDropdown, setShowPassengersDropdown] = useState(false);
    const [showClassDropdown, setShowClassDropdown] = useState(false);
    const [formData, setFormData] = useState({
        from: '',
        to: '',
        departureDate: '',
        returnDate: '',
        adults: 1,
        children: 0,
        infants: 0,
        class: 'Economy',
        destination: '',
        checkIn: '',
        checkOut: '',
        rooms: '1',
        guests: '2',
        tourType: '',
        duration: '',
        travelers: '1'
    });

    const handleInputChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const incrementPassenger = (type) => {
        setFormData({ ...formData, [type]: formData[type] + 1 });
    };

    const decrementPassenger = (type) => {
        if (formData[type] > 0) {
            // Don't allow adults to go below 1
            if (type === 'adults' && formData[type] === 1) return;
            setFormData({ ...formData, [type]: formData[type] - 1 });
        }
    };

    const getPassengerText = () => {
        const total = formData.adults + formData.children + formData.infants;
        if (total === 1) return '1 Adult';
        const parts = [];
        if (formData.adults > 0) parts.push(`${formData.adults} Adult${formData.adults > 1 ? 's' : ''}`);
        if (formData.children > 0) parts.push(`${formData.children} Child${formData.children > 1 ? 'ren' : ''}`);
        if (formData.infants > 0) parts.push(`${formData.infants} Infant${formData.infants > 1 ? 's' : ''}`);
        return parts.join(', ');
    };

    const handleSearch = () => {
        console.log('Search:', activeTab, formData);
    };

    return (
        <div className="hero-booking-wrapper">
            <div className="hero-background"></div>
            <div className="hero-overlay"></div>

            <div className="hero-container">
                <div className="hero-header">
                    <h1 className="hero-title">Book Exclusive Travel</h1>
                    <p className="hero-subtitle">Find the best deals for your journey</p>
                </div>

                <div className="booking-widget">
                    {/* Horizontal Tab Navigation */}
                    <div className="booking-tabs-horizontal">
                        <button
                            className={`tab-item ${activeTab === 'flights' ? 'active' : ''}`}
                            onClick={() => setActiveTab('flights')}
                        >
                            <Plane size={18} />
                            <span>Flights</span>
                        </button>
                        <button
                            className={`tab-item ${activeTab === 'hotels' ? 'active' : ''}`}
                            onClick={() => setActiveTab('hotels')}
                        >
                            <Hotel size={18} />
                            <span>Hotels</span>
                        </button>
                        <button
                            className={`tab-item ${activeTab === 'tours' ? 'active' : ''}`}
                            onClick={() => setActiveTab('tours')}
                        >
                            <MapPin size={18} />
                            <span>Tours</span>
                        </button>
                    </div>

                    {/* Compact Horizontal Forms */}
                    <div className="booking-form-compact">
                        {/* Flights Form */}
                        {activeTab === 'flights' && (
                            <>
                                {/* Flight Type Options */}
                                <div className="flight-type-options">
                                    <div className="flight-type-left">
                                        <button
                                            className={`flight-type-btn ${flightType === 'roundTrip' ? 'active' : ''}`}
                                            onClick={() => setFlightType('roundTrip')}
                                        >
                                            Round Trip
                                        </button>
                                        <button
                                            className={`flight-type-btn ${flightType === 'oneWay' ? 'active' : ''}`}
                                            onClick={() => setFlightType('oneWay')}
                                        >
                                            One Way
                                        </button>
                                        <button
                                            className={`flight-type-btn ${flightType === 'multiCity' ? 'active' : ''}`}
                                            onClick={() => setFlightType('multiCity')}
                                        >
                                            Multi-City
                                        </button>
                                    </div>

                                    <div className="flight-type-right">
                                        {/* Passengers Dropdown */}
                                        <div
                                            className="quick-select"
                                            onClick={() => setShowPassengersDropdown(!showPassengersDropdown)}
                                        >
                                            <Users size={16} />
                                            <span className="quick-select-value">{getPassengerText()}</span>
                                            <ChevronDown size={14} className="dropdown-arrow" />

                                            {showPassengersDropdown && (
                                                <div
                                                    className="passenger-selector-menu"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <div className="passenger-selector-header">
                                                        Select Passengers
                                                    </div>

                                                    {/* Adult Counter */}
                                                    <div className="passenger-row">
                                                        <div className="passenger-info">
                                                            <div className="passenger-type">Adult</div>
                                                            <div className="passenger-age">( 12 years & above )</div>
                                                        </div>
                                                        <div className="passenger-controls">
                                                            <button
                                                                className="counter-btn"
                                                                onClick={() => decrementPassenger('adults')}
                                                                disabled={formData.adults <= 1}
                                                            >
                                                                <Minus size={16} />
                                                            </button>
                                                            <span className="counter-value">{formData.adults}</span>
                                                            <button
                                                                className="counter-btn"
                                                                onClick={() => incrementPassenger('adults')}
                                                            >
                                                                <Plus size={16} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Child Counter */}
                                                    <div className="passenger-row">
                                                        <div className="passenger-info">
                                                            <div className="passenger-type">Child</div>
                                                            <div className="passenger-age">( 2-12 Years )</div>
                                                        </div>
                                                        <div className="passenger-controls">
                                                            <button
                                                                className="counter-btn"
                                                                onClick={() => decrementPassenger('children')}
                                                                disabled={formData.children <= 0}
                                                            >
                                                                <Minus size={16} />
                                                            </button>
                                                            <span className="counter-value">{formData.children}</span>
                                                            <button
                                                                className="counter-btn"
                                                                onClick={() => incrementPassenger('children')}
                                                            >
                                                                <Plus size={16} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Infant Counter */}
                                                    <div className="passenger-row">
                                                        <div className="passenger-info">
                                                            <div className="passenger-type">Infant</div>
                                                            <div className="passenger-age">( Under 2 Years )</div>
                                                        </div>
                                                        <div className="passenger-controls">
                                                            <button
                                                                className="counter-btn"
                                                                onClick={() => decrementPassenger('infants')}
                                                                disabled={formData.infants <= 0}
                                                            >
                                                                <Minus size={16} />
                                                            </button>
                                                            <span className="counter-value">{formData.infants}</span>
                                                            <button
                                                                className="counter-btn"
                                                                onClick={() => incrementPassenger('infants')}
                                                            >
                                                                <Plus size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Class Dropdown */}
                                        <div className="quick-select" onClick={() => setShowClassDropdown(!showClassDropdown)}>
                                            <Plane size={16} className="quick-select-icon" />
                                            <span className="quick-select-value">{formData.class}</span>
                                            <ChevronDown size={14} className="dropdown-arrow" />

                                            {showClassDropdown && (
                                                <div className="custom-dropdown-menu">
                                                    <div
                                                        className="dropdown-item"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleInputChange('class', 'Economy');
                                                            setShowClassDropdown(false);
                                                        }}
                                                    >
                                                        Economy
                                                    </div>
                                                    <div
                                                        className="dropdown-item"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleInputChange('class', 'Business');
                                                            setShowClassDropdown(false);
                                                        }}
                                                    >
                                                        Business
                                                    </div>
                                                    <div
                                                        className="dropdown-item"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleInputChange('class', 'First Class');
                                                            setShowClassDropdown(false);
                                                        }}
                                                    >
                                                        First Class
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Input Fields Row */}
                                <div className="form-horizontal">
                                    <div className="form-field">
                                        <label>From</label>
                                        <input
                                            type="text"
                                            placeholder="Sialkot - SKT"
                                            value={formData.from}
                                            onChange={(e) => handleInputChange('from', e.target.value)}
                                        />
                                    </div>

                                    <button className="swap-btn">
                                        <ArrowRightLeft size={16} />
                                    </button>

                                    <div className="form-field">
                                        <label>To</label>
                                        <input
                                            type="text"
                                            placeholder="Arrival"
                                            value={formData.to}
                                            onChange={(e) => handleInputChange('to', e.target.value)}
                                        />
                                    </div>

                                    <div className="form-field">
                                        <label>Departure</label>
                                        <input
                                            type="date"
                                            value={formData.departureDate}
                                            onChange={(e) => handleInputChange('departureDate', e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Search Button Row */}
                                <div className="search-row">
                                    <button className="search-button" onClick={handleSearch}>
                                        <Search size={18} />
                                        Search
                                    </button>
                                </div>
                            </>
                        )}

                        {/* Hotels Form */}
                        {activeTab === 'hotels' && (
                            <div className="form-horizontal">
                                <div className="form-field form-field-wide">
                                    <label>Destination</label>
                                    <input
                                        type="text"
                                        placeholder="City or Hotel"
                                        value={formData.destination}
                                        onChange={(e) => handleInputChange('destination', e.target.value)}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Check-in</label>
                                    <input
                                        type="date"
                                        value={formData.checkIn}
                                        onChange={(e) => handleInputChange('checkIn', e.target.value)}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Check-out</label>
                                    <input
                                        type="date"
                                        value={formData.checkOut}
                                        onChange={(e) => handleInputChange('checkOut', e.target.value)}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Rooms</label>
                                    <select
                                        value={formData.rooms}
                                        onChange={(e) => handleInputChange('rooms', e.target.value)}
                                    >
                                        <option>1 Room</option>
                                        <option>2 Rooms</option>
                                        <option>3 Rooms</option>
                                        <option>4+ Rooms</option>
                                    </select>
                                </div>

                                <div className="form-field">
                                    <label>Guests</label>
                                    <select
                                        value={formData.guests}
                                        onChange={(e) => handleInputChange('guests', e.target.value)}
                                    >
                                        <option>1 Guest</option>
                                        <option>2 Guests</option>
                                        <option>3 Guests</option>
                                        <option>4+ Guests</option>
                                    </select>
                                </div>

                                <button className="search-button" onClick={handleSearch}>
                                    <Search size={18} />
                                    Search
                                </button>
                            </div>
                        )}

                        {/* Tours Form */}
                        {activeTab === 'tours' && (
                            <div className="form-horizontal">
                                <div className="form-field form-field-wide">
                                    <label>Destination</label>
                                    <input
                                        type="text"
                                        placeholder="Where to?"
                                        value={formData.destination}
                                        onChange={(e) => handleInputChange('destination', e.target.value)}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Tour Type</label>
                                    <select
                                        value={formData.tourType}
                                        onChange={(e) => handleInputChange('tourType', e.target.value)}
                                    >
                                        <option value="">Select</option>
                                        <option>Umrah</option>
                                        <option>Hajj</option>
                                        <option>Leisure</option>
                                    </select>
                                </div>

                                <div className="form-field">
                                    <label>Departure</label>
                                    <input
                                        type="date"
                                        value={formData.departureDate}
                                        onChange={(e) => handleInputChange('departureDate', e.target.value)}
                                    />
                                </div>

                                <div className="form-field">
                                    <label>Duration</label>
                                    <select
                                        value={formData.duration}
                                        onChange={(e) => handleInputChange('duration', e.target.value)}
                                    >
                                        <option value="">Select</option>
                                        <option>3 Days</option>
                                        <option>7 Days</option>
                                        <option>14 Days</option>
                                    </select>
                                </div>

                                <div className="form-field">
                                    <label>Travelers</label>
                                    <select
                                        value={formData.travelers}
                                        onChange={(e) => handleInputChange('travelers', e.target.value)}
                                    >
                                        <option>1 Traveler</option>
                                        <option>2 Travelers</option>
                                        <option>3 Travelers</option>
                                        <option>4+ Travelers</option>
                                    </select>
                                </div>

                                <button className="search-button" onClick={handleSearch}>
                                    <Search size={18} />
                                    Search
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .hero-booking-wrapper {
                    position: relative;
                    min-height: 70vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                }

                .hero-background {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-image: url('/luxury-resort-night.jpg');
                    background-size: cover;
                    background-position: center;
                    z-index: 1;
                }

                .hero-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7));
                    z-index: 2;
                }

                .hero-container {
                    position: relative;
                    z-index: 3;
                    max-width: 1400px;
                    width: 100%;
                    padding: 3rem 2rem;
                }

                .hero-header {
                    text-align: center;
                    margin-bottom: 2.5rem;
                }

                .hero-title {
                    font-size: 2.8rem;
                    font-weight: 700;
                    color: #ffffff;
                    margin-bottom: 0.5rem;
                    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
                }

                .hero-subtitle {
                    font-size: 1.1rem;
                    color: #e0e0e0;
                    font-weight: 300;
                }

                .booking-widget {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border-radius: 16px;
                    overflow: visible;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                }

                .booking-tabs-horizontal {
                    display: flex;
                    background: white;
                    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
                    border-radius: 16px 16px 0 0;
                }

                .tab-item {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    padding: 1rem 1.5rem;
                    background: transparent;
                    border: none;
                    color: #666;
                    font-size: 0.95rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    position: relative;
                }

                .tab-item:hover {
                    background: rgba(27, 120, 206, 0.05);
                    color: #1B78CE;
                }

                .tab-item.active {
                    background: white;
                    color: #1B78CE;
                }

                .tab-item.active::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 3px;
                    background: #1B78CE;
                }

                .booking-form-compact {
                    padding: 1.5rem;
                    overflow: visible;
                }

                .flight-type-options {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1.5rem;
                    background: transparent;
                    padding: 4px 15px 4px 15px;
                    border-radius:10px;
                    overflow: visible;
                }

                .flight-type-left {
                    display: flex;
                    gap: 0.75rem;
                }

                .flight-type-right {
                    display: flex;
                    gap: 0.75rem;
                    align-items: center;
                    overflow: visible;
                }

                .quick-select {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.5rem 0.875rem;
                    min-width: 140px;
                    background: white;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    color: #333;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    position: relative;
                }

                .quick-select:hover {
                    border-color: #1B78CE;
                    box-shadow: 0 0 0 3px rgba(27, 120, 206, 0.1);
                }

                .quick-select-icon {
                    color: #666;
                    flex-shrink: 0;
                }

                .quick-select-value {
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #333;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    flex: 1;
                }

                .dropdown-arrow {
                    color: #999;
                    flex-shrink: 0;
                    pointer-events: none;
                }

                .custom-dropdown-menu {
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 0;
                    right: 0;
                    background: white;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    z-index: 1000;
                    overflow: hidden;
                }

                .dropdown-item {
                    padding: 0.75rem 1rem;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    font-size: 0.9rem;
                    color: #333;
                  
                }

                .dropdown-item:hover {
                    background: #f5f9ff;
                    color: #1B78CE;
                }

                .passenger-selector-menu {
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 0;
                    min-width: 320px;
                    background: white;
                    border: 1px solid #ddd;
                    border-radius: 12px;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
                    z-index: 99999;
                }

                .passenger-selector-header {
                    padding: 10px;
                    font-size: 1rem;
                    font-weight: 700;
                    color: #333;
                    border-bottom: 1px solid #eee;
                    background: #f8f9fa;
                      border-radius: 10px;
                }

                .passenger-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 10px;
                    border-bottom: 1px solid #eee;
                      border-radius: 10px;
                }

                .passenger-row:last-child {
                    border-bottom: none;
                }

                .passenger-info {
                    display: flex;
                    flex-direction: column;
                    gap: 0.25rem;
                }

                .passenger-type {
                    font-size: 14px;
                    font-weight: 600;
                    color: #000;
                }

                .passenger-age {
                    font-size: 10px;
                    color: #000;
                }

                .passenger-controls {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .counter-btn {
                    width: 25px;
                    height: 25px;
                    border-radius: 6px;
                    border: 1px solid #ddd;
                    background: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    color: #000;
                }

                .counter-btn:hover:not(:disabled) {
                    background: #1B78CE;
                    border-color: #1B78CE;
                    color: white;
                }

                .counter-btn:disabled {
                    opacity: 0.3;
                    cursor: not-allowed;
                }

                .counter-value {
                    font-size: 12px;
                    font-weight: 600;
                    color: #000;
                    min-width: 24px;
                    text-align: center;
                }

                .flight-type-btn {
                    padding: 0.6rem 1.5rem;
                    background: transparent;
                    border: 1px solid transparent;
                    border-radius: 6px;
                    color: #000;
                    font-size: 0.9rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .flight-type-btn:hover {
                    background: rgba(27, 120, 206, 0.1);
                    color: #1B78CE;
                }

                .flight-type-btn.active {
                    background: #1B78CE;
                    color: white;
                }

                .form-horizontal {
                    display: flex;
                    align-items: flex-end;
                    gap: 1rem;
                    flex-wrap: wrap;
                }

                .form-field {
                    flex: 1;
                    min-width: 150px;
                    display: flex;
                    flex-direction: column;
                }

                .form-field-wide {
                    flex: 1.5;
                    min-width: 200px;
                }

                .form-field label {
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #666;
                    margin-bottom: 0.4rem;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .form-field input,
                .form-field select {
                    padding: 0.75rem 1rem;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    font-size: 0.95rem;
                    color: #333;
                    background: white;
                    transition: all 0.3s ease;
                    outline: none;
                }

                .form-field input:focus,
                .form-field select:focus {
                    border-color: #1B78CE;
                    box-shadow: 0 0 0 3px rgba(27, 120, 206, 0.1);
                }

                .form-field input::placeholder {
                    color: #999;
                }

                .swap-btn {
                    background: #f5f5f5;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    padding: 0.75rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-bottom: 0;
                    height: 42px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .swap-btn:hover {
                    background: #1B78CE;
                    border-color: #1B78CE;
                    color: white;
                }

                .search-row {
                    display: flex;
                    justify-content: flex-end;
                    margin-top: 1rem;
                }

                .search-button {
                    padding: 0.75rem 2rem;
                    background: linear-gradient(135deg, #1B78CE 0%, #1557a0 100%);
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    white-space: nowrap;
                    box-shadow: 0 4px 12px rgba(27, 120, 206, 0.3);
                }

                .search-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(27, 120, 206, 0.4);
                }

                @media (max-width: 1200px) {
                    .form-horizontal {
                        flex-wrap: wrap;
                    }

                    .form-field {
                        min-width: 200px;
                    }
                }

                @media (max-width: 768px) {
                    .hero-booking-wrapper {
                        min-height: auto;
                        padding: 2rem 0;
                    }

                    .hero-title {
                        font-size: 2rem;
                    }

                    .hero-subtitle {
                        font-size: 1rem;
                    }

                    .booking-tabs-horizontal {
                        flex-wrap: wrap;
                    }

                    .tab-item {
                        flex: 1 1 33%;
                        padding: 0.875rem 1rem;
                        font-size: 0.85rem;
                    }

                    .form-horizontal {
                        flex-direction: column;
                        align-items: stretch;
                    }

                    .form-field,
                    .form-field-wide {
                        min-width: 100%;
                    }

                    .swap-btn {
                        display: none;
                    }

                    .search-button {
                        width: 100%;
                        justify-content: center;
                    }
                }
            `}</style>
        </div>
    );
};

export default HeroBooking;
