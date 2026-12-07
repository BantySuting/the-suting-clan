import { useState, useEffect } from "react";
import { compressImage } from "../lib/imagecompressor";
import { indianStates, meghalayaDistricts } from "../data/locations";
import "../styles/register.css";

function Register() {

    // 1. State variables
    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState("");
    const [photoError, setPhotoError] = useState("");
    const [processing, setProcessing] = useState(false);
    const [formError, setFormError] = useState("");
    const [success, setSuccess] = useState("");

    // Location and educational qualification
const [selectedState, setSelectedState] = useState("");
const [selectedDistrict, setSelectedDistrict] = useState("");
const [qualification, setQualification] = useState("");


// Qualifications that require additional details
const showEducationDetails = [
    "ITI",
    "Diploma",
    "Graduate",
    "Postgraduate",
    "Doctorate",
    "Professional Qualification",
    "Other"
].includes(qualification);

    const now = new Date();

const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");

    // 2. Photograph preview
    useEffect(() => {

        if (!photo) {
            setPreview("");
            return;
        }

        const url = URL.createObjectURL(photo);

        setPreview(url);

        return () => URL.revokeObjectURL(url);

    }, [photo]);

    // 3. Photograph compression
    async function handlePhotoChange(event) {

        const input = event.target;
        const file = input.files[0];

        setPhotoError("");
        setPhoto(null);

        if (!file) return;

        setProcessing(true);

        try {

            const compressedPhoto = await compressImage(file);
            setPhoto(compressedPhoto);

        } catch (error) {

            setPhotoError(error.message);
            input.value = "";

        } finally {

            setProcessing(false);

        }
    }

    // 4. Allow only digits in number fields
    function handleNumericInput(event, maxLength) {

        event.target.value = event.target.value
            .replace(/[^0-9]/g, "")
            .slice(0, maxLength);

    }

    // 5. Registration form validation
    function handleSubmit(event) {

        event.preventDefault();

        setFormError("");
        setSuccess("");

        const formData = new FormData(event.currentTarget);

        const fullName = formData.get("fullName").trim();
        const dob = formData.get("dob");
        const phone = formData.get("phone");
        const email = formData.get("email").trim();
        const address = formData.get("address").trim();
        const district = formData.get("district").trim();
        const state = formData.get("state").trim();
        const pincode = formData.get("pincode");
       
        const educationLevel = formData.get("qualification");

const degree = (
    formData.get("degree") || ""
).trim();

const specialization = (
    formData.get("specialization") || ""
).trim();

        const occupation = formData.get("occupation").trim();
        const about = formData.get("about").trim();
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (!photo || photo.size > 50000) {
            setFormError("Please select a valid passport photograph.");
            return;
        }

        if (!fullName) {
            setFormError("Please enter your full name.");
            return;
        }

        if (!dob || dob > today) {
            setFormError("Please enter a valid date of birth.");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            setFormError("Enter a valid 10-digit Indian mobile number.");
            return;
        }

        if (!address || !district || !state) {
            setFormError("Please enter your complete address.");
            return;
        }

        if (!/^[1-9][0-9]{5}$/.test(pincode)) {
            setFormError("Please enter a valid 6-digit PIN code.");
            return;
        }

        if (password.length < 8) {
            setFormError("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setFormError("Passwords do not match.");
            return;
        }

        if (!formData.get("declaration") ||
            !formData.get("consent")) {

            setFormError("Please accept the declaration and consent.");
            return;
        }

        setSuccess("Form validation successful!");

    }

    // 6. Display registration form
    return (

        <div className="register-container">

            <div className="register-heading">

                <span className="register-logo">🌳</span>

                <h1>Membership Registration</h1>

                <p>Preserving our roots. Connecting generations.</p>

            </div>

            <form
                className="register-form"
                onSubmit={handleSubmit}
                onChange={() => {
                    setFormError("");
                    setSuccess("");
                }}
            >

                <p className="required-note">
                    Fields marked with * are mandatory.
                </p>

                {/* SECTION 1: Personal Information */}

                <h2 className="section-heading">
                    01 — Personal Information
                </h2>

                <div className="form-group photo-group">

                    <label>Passport-size Photograph *</label>

                    <div className="photo-preview">

                        {preview ? (
                            <img
                                src={preview}
                                alt="Passport photograph preview"
                            />
                        ) : (
                            <span>No Photo</span>
                        )}

                    </div>

                    <input
                        type="file"
                        id="photo"
                        name="photo"
                        aria-label="Passport-size photograph"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoChange}
                        disabled={processing}
                        required
                    />

                    {processing && (
                        <small>Compressing photograph...</small>
                    )}

                    {photo && (
                        <small className="photo-success">
                            Photo size: {(photo.size / 1000).toFixed(2)} KB
                        </small>
                    )}

                    {photoError && (
                        <small className="photo-error">
                            {photoError}
                        </small>
                    )}

                    <small className="photo-instructions">
                        Dimensions: 280 × 360 pixels.
                        <br />
                        Recommended size: 15–30 KB.
                        <br />
                        Maximum stored size: 50 KB.
                        <br />
                        JPG, PNG and WebP accepted.
                        <br />
                        Automatically compressed.
                    </small>

                </div>

                <div className="form-row">

                    <div className="form-group">

                        <label htmlFor="fullName">
                            Full Name *
                        </label>

                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            placeholder="Enter your full name"
                            maxLength={150}
                            autoComplete="name"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="dob">
                            Date of Birth *
                        </label>

                        <input
                            type="date"
                            id="dob"
                            name="dob"
                            max={today}
                            autoComplete="bday"
                            required
                        />

                    </div>

                </div>

                {/* SECTION 2: Contact Information */}

                <h2 className="section-heading">
                    02 — Contact Information
                </h2>

                <div className="form-row">

                    <div className="form-group">

                        <label htmlFor="phone">
                            Mobile Number *
                        </label>

                        <div className="phone-input">

                            <span className="country-code">
                                +91
                            </span>

                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="10-digit mobile number"
                                inputMode="numeric"
                                maxLength={10}
                                pattern="[6-9][0-9]{9}"
                                title="Enter 10 digits starting with 6, 7, 8 or 9"
                                autoComplete="tel-national"
                                onChange={(event) =>
                                    handleNumericInput(event, 10)
                                }
                                required
                            />

                        </div>

                        <small>
                            Used for login and account recovery.
                        </small>

                    </div>

                    <div className="form-group">

                        <label htmlFor="email">
                            Email Address (Optional)
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email if available"
                            autoComplete="email"
                            maxLength={254}
                        />

                    </div>

                </div>

                <div className="form-group">

                    <label htmlFor="address">
                        Residential Address *
                    </label>

                    <textarea
                        id="address"
                        name="address"
                        placeholder="House number, village, town or locality"
                        rows={3}
                        maxLength={500}
                        required
                    />

                </div>

                {/* State and district selection */}

<div className="form-row">

    <div className="form-group">

        <label htmlFor="state">
            State / Union Territory *
        </label>

        <select
            id="state"
            name="state"
            value={selectedState}
            onChange={(event) => {
                setSelectedState(event.target.value);
                setSelectedDistrict("");
            }}
            required
        >

            <option value="">
                Select your state
            </option>

            {indianStates.map((state) => (
                <option key={state} value={state}>
                    {state}
                </option>
            ))}

        </select>

    </div>

    <div className="form-group">

        <label htmlFor="district">
            District *
        </label>

        {selectedState === "Meghalaya" ? (

            <select
                id="district"
                name="district"
                value={selectedDistrict}
                onChange={(event) =>
                    setSelectedDistrict(event.target.value)
                }
                required
            >

                <option value="">
                    Select your district
                </option>

                {meghalayaDistricts.map((district) => (
                    <option key={district} value={district}>
                        {district}
                    </option>
                ))}

            </select>

        ) : (

            <input
                type="text"
                id="district"
                name="district"
                placeholder="Enter your district"
                value={selectedDistrict}
                onChange={(event) =>
                    setSelectedDistrict(event.target.value)
                }
                disabled={!selectedState}
                maxLength={100}
                required
            />

        )}

    </div>

</div>

                <div className="form-group">

                    <label htmlFor="pincode">
                        PIN Code *
                    </label>

                    <input
                        type="text"
                        id="pincode"
                        name="pincode"
                        placeholder="6-digit PIN code"
                        inputMode="numeric"
                        maxLength={6}
                        pattern="[1-9][0-9]{5}"
                        title="Enter a valid 6-digit PIN code"
                        onChange={(event) =>
                            handleNumericInput(event, 6)
                        }
                        required
                    />

                </div>

               {/* SECTION 3: Education and Occupation */}

<h2 className="section-heading">
    03 — Education and Occupation
</h2>

<div className="form-group">

    <label htmlFor="qualification">
        Highest Educational Qualification
    </label>

    <select
        id="qualification"
        name="qualification"
        value={qualification}
        onChange={(event) =>
            setQualification(event.target.value)
        }
    >

        <option value="">Select qualification</option>
        <option>No Formal Education</option>
        <option>Primary School</option>
        <option>Middle School</option>
        <option>Class 10</option>
        <option>Class 12</option>
        <option>ITI</option>
        <option>Diploma</option>
        <option>Graduate</option>
        <option>Postgraduate</option>
        <option>Doctorate</option>
        <option>Professional Qualification</option>
        <option>Other</option>

    </select>

</div>

{/* Additional education details */}

{showEducationDetails && (

    <div className="form-row" key={qualification}>

        <div className="form-group">

            <label htmlFor="degree">
                Degree / Course Name
            </label>

            <input
                type="text"
                id="degree"
                name="degree"
                maxLength={150}
                placeholder={
                    qualification === "Graduate"
                        ? "B.Tech, B.Sc, B.A, B.Arch, etc."
                        : qualification === "Postgraduate"
                        ? "M.Tech, M.Sc, MBA, etc."
                        : qualification === "Diploma"
                        ? "Diploma in Engineering, etc."
                        : qualification === "ITI"
                        ? "Enter ITI course"
                        : qualification === "Doctorate"
                        ? "Ph.D, etc."
                        : "Enter your course or degree"
                }
            />

        </div>

        <div className="form-group">

            <label htmlFor="specialization">
                Specialization / Branch / Trade
            </label>

            <input
                type="text"
                id="specialization"
                name="specialization"
                placeholder="CSE, ECE, Civil, Architecture, etc."
                maxLength={150}
            />

        </div>

    </div>

)}

{/* Occupation */}

<div className="form-group">

    <label htmlFor="occupation">
        Occupation
    </label>

    <input
        type="text"
        id="occupation"
        name="occupation"
        placeholder="Student, farmer, engineer, teacher, etc."
        maxLength={100}
    />

</div>

{/* About yourself */}

<div className="form-group">

    <label htmlFor="about">
        About Yourself (Optional)
    </label>

    <textarea
        id="about"
        name="about"
        rows={5}
        maxLength={1000}
        placeholder="Tell us about yourself, your interests, achievements, skills or anything you would like to share."
    />

    <small>Maximum 1,000 characters.</small>

</div>

                {/* SECTION 4: Account Security */}

                <h2 className="section-heading">
                    04 — Account Security
                </h2>

                <div className="form-row">

                    <div className="form-group">

                        <label htmlFor="password">
                            Password *
                        </label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Minimum 8 characters"
                            minLength={8}
                            autoComplete="new-password"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="confirmPassword">
                            Confirm Password *
                        </label>

                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Re-enter password"
                            minLength={8}
                            autoComplete="new-password"
                            required
                        />

                    </div>

                </div>

                {/* SECTION 5: Declaration */}

                <h2 className="section-heading">
                    05 — Declaration and Consent
                </h2>

                <label className="checkbox-group">

                    <input
                        type="checkbox"
                        name="declaration"
                        required
                    />

                    <span>
                        I confirm that the information provided
                        is correct.
                    </span>

                </label>

                <label className="checkbox-group">

                    <input
                        type="checkbox"
                        name="consent"
                        required
                    />

                    <span>
                        I consent to the storage and processing
                        of my information for clan membership
                        purposes.
                    </span>

                </label>

                {/* Form messages */}

                {formError && (
                    <div className="form-error" role="alert">
                        {formError}
                    </div>
                )}

                {success && (
                    <div className="form-success" role="status">
                        {success}
                    </div>
                )}

                {/* Submit button */}

                <button
                    type="submit"
                    className="register-button"
                    disabled={processing}
                >

                    {processing
                        ? "Processing photograph..."
                        : "Submit Membership Application"}

                </button>

                <p className="approval-note">
                    Membership is subject to administrator approval.
                </p>

            </form>

        </div>

    );
}

export default Register;