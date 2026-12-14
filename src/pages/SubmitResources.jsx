import { useState } from "react";
import { supabase } from "../services/supabase";
import "../style/submit.css";
import Navbar from "../components/Navbar";

function Submit() {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        location: "",
        area: "",
        eligibility: "",
        contact_phone: "",
        contact_email: "",
        website_url: "",
        source_url: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const {
                data: { user },
                error: userError
            } = await supabase.auth.getUser();

            if (userError) throw userError;

            if (!user) {
                throw new Error("Please log in before submitting a resource.");
            }

            const { error } = await supabase
                .from("submissions")
                .insert({
                    ...formData,
                    submitted_by: user.id
                });

            if (error) throw error;

            setMessage("Your resource suggestion has been submitted!");

            setFormData({
                name: "",
                category: "",
                description: "",
                location: "",
                area: "",
                eligibility: "",
                contact_phone: "",
                contact_email: "",
                website_url: "",
                source_url: ""
            });

        } catch (error) {
            console.error(error);
            setMessage(error.message || "Submission failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="submitPage">
            <Navbar />

            <div className="submitHeader">
                <h1>Know a resource?</h1>
            </div>

            <form className="submitForm" onSubmit={handleSubmit}>

                <section className="submitSection">
                    <div className="sectionHeading">
                        <span className="sectionNumber">01</span>
                        <div>
                            <h2>Resource information</h2>
                            <p>Tell us about the organisation or service.</p>
                        </div>
                    </div>

                    <div className="formGrid">
                        <div className="formGroup fullWidth">
                            <label htmlFor="name">Resource name *</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="e.g. Community Care Centre"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="formGroup fullWidth">
                            <label htmlFor="category">Category *</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select a category</option>
                                <option value="Mental Health">Mental Health</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Shelter">Shelter</option>
                                <option value="Food">Food Assistance</option>
                                <option value="Legal">Legal Assistance</option>
                                <option value="Education">Education</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="formGroup fullWidth">
                            <label htmlFor="description">Description *</label>
                            <textarea
                                id="description"
                                name="description"
                                placeholder="What does this resource offer? How does it help people?"
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                                required
                            />
                        </div>
                    </div>
                </section>

                <section className="submitSection">
                    <div className="sectionHeading">
                        <span className="sectionNumber">02</span>
                        <div>
                            <h2>Location & eligibility</h2>
                            <p>Help people understand whether they can access it.</p>
                        </div>
                    </div>

                    <div className="formGrid">
                        <div className="formGroup">
                            <label htmlFor="location">Location</label>
                            <input
                                id="location"
                                name="location"
                                type="text"
                                placeholder="e.g. Cape Town"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="formGroup">
                            <label htmlFor="area">Area / Province</label>
                            <input
                                id="area"
                                name="area"
                                type="text"
                                placeholder="e.g. Western Cape"
                                value={formData.area}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="formGroup fullWidth">
                            <label htmlFor="eligibility">Eligibility requirements</label>
                            <textarea
                                id="eligibility"
                                name="eligibility"
                                placeholder="Who can access this service? Are there any requirements?"
                                value={formData.eligibility}
                                onChange={handleChange}
                                rows="3"
                            />
                        </div>
                    </div>
                </section>

                <section className="submitSection">
                    <div className="sectionHeading">
                        <span className="sectionNumber">03</span>
                        <div>
                            <h2>Contact details</h2>
                            <p>Provide ways for people to reach the organisation.</p>
                        </div>
                    </div>

                    <div className="formGrid">
                        <div className="formGroup">
                            <label htmlFor="contact_phone">Phone number</label>
                            <input
                                id="contact_phone"
                                name="contact_phone"
                                type="tel"
                                placeholder="+27 ..."
                                value={formData.contact_phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="formGroup">
                            <label htmlFor="contact_email">Email address</label>
                            <input
                                id="contact_email"
                                name="contact_email"
                                type="email"
                                placeholder="contact@example.org"
                                value={formData.contact_email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="formGroup fullWidth">
                            <label htmlFor="website_url">Website</label>
                            <input
                                id="website_url"
                                name="website_url"
                                type="url"
                                placeholder="https://example.org"
                                value={formData.website_url}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </section>

                <section className="submitSection">
                    <div className="sectionHeading">
                        <span className="sectionNumber">04</span>
                        <div>
                            <h2>Source information</h2>
                            <p>Help us verify the information provided.</p>
                        </div>
                    </div>

                    <div className="formGroup">
                        <label htmlFor="source_url">Source URL</label>
                        <input
                            id="source_url"
                            name="source_url"
                            type="url"
                            placeholder="https://source-of-information.org"
                            value={formData.source_url}
                            onChange={handleChange}
                        />
                        <small>
                            Where did you find out about this resource?
                            Provide a link to the original source if possible.
                        </small>
                    </div>
                </section>

                <div className="submitFooter">
                    <p>
                        All submissions are reviewed before being
                        added to the OpenArms directory.
                    </p>

                    {message && (
                        <div className="submitMessage" role="status">
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="submitButton"
                        disabled={loading}
                    >
                        {loading ? "Submitting..." : "Submit resource"}
                        {!loading && <span>→</span>}
                    </button>
                </div>

            </form>
        </main>
    );
}

export default Submit;
