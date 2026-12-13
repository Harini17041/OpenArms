
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';
import Navbar from '../components/Navbar';
import '../style/resourceDetails.css';
import SaveResource from "../components/SaveResource";

function ResourceDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchResource() {
            setLoading(true);
            setError('');

            const { data, error } = await supabase
                .from('resources')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                console.error('Resource fetch error:', error);
                setError('Unable to load this resource.');
                setResource(null);
            } else {
                setResource(data);
            }

            setLoading(false);
        }

        fetchResource();
    }, [id]);

    if (loading) {
        return <p>Loading resource...</p>;
    }

    if (error || !resource) {
        return (
            <div className="resourceNotFound">
                <h2>Resource not found</h2>
                <p>{error || 'This resource does not exist.'}</p>
                <button onClick={() => navigate('/explore')}>
                    Back to Explore
                </button>
            </div>
        );
    }

    return (
        <>
            <Navbar />

            <main className="resourceDetails">

                <button
                    className="backButton"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>

                <section className="resourceHero">
                    <SaveResource resourceId={resource.id} />

                    <span className="resourceCategory">
                        {resource.category}
                    </span>

                    <h1>{resource.name}</h1>

                    <p className="resourceLocation">
                        {resource.location}
                    </p>

                    <p className="resourceDescription">
                        {resource.description}
                    </p>

                </section>

                <section className="resourceInformation">

                    <div className="resourceInfoCard">
                        <h2>About this resource</h2>
                        <p>{resource.description || 'No description available.'}</p>
                    </div>

                    <div className="resourceInfoCard">
                        <h2>Location and availability</h2>

                        {resource.location && (
                            <p>
                                <strong>Location:</strong> {resource.location}
                            </p>
                        )}

                        {resource.service_area && (
                            <p>
                                <strong>Service area:</strong> {resource.service_area}
                            </p>
                        )}
                    </div>

                    <div className="resourceInfoCard">
                        <h2>Contact information</h2>

                        {resource.contact_phone && (
                            <p>
                                <strong>Phone:</strong> {resource.contact_phone}
                            </p>
                        )}

                        {resource.contact_email && (
                            <p>
                                <strong>Email:</strong> {resource.contact_email}
                            </p>
                        )}

                        {resource.website_url && (
                            <a
                                href={
                                    resource.website_url.startsWith('http://') ||
                                        resource.website_url.startsWith('https://')
                                        ? resource.website_url
                                        : `https://${resource.website_url}`
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit website ↗
                            </a>
                        )}

                        {!resource.contact_phone && !resource.contact_email && !resource.website_url && (
                            <p>Contact information unavailable.</p>
                        )}
                    </div>

                </section>

            </main>

        </>
    );
}

export default ResourceDetails;
