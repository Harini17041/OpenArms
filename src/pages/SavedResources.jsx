
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import "../style/savedResources.css";
import Navbar from "../components/Navbar";

function SavedResources() {
    const navigate = useNavigate();

    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchSavedResources();
    }, []);

    async function fetchSavedResources() {
        setLoading(true);
        setError("");

        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            navigate("/login");
            return;
        }

        const { data, error } = await supabase
            .from("saved_resources")
            .select(`
                id,
                created_at,
                resources (*)
            `)
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            console.error(error);
            setError("Unable to load your saved resources.");
        } else {
            setResources(
                data
                    .map(item => item.resources)
                    .filter(Boolean)
            );
        }

        setLoading(false);
    }

    async function removeResource(resourceId) {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            navigate("/login");
            return;
        }

        const { error } = await supabase
            .from("saved_resources")
            .delete()
            .eq("user_id", user.id)
            .eq("resource_id", resourceId);

        if (error) {
            console.error(error);
            setError("Unable to remove this resource.");
            return;
        }

        setResources(prev =>
            prev.filter(resource => resource.id !== resourceId)
        );
    }

    if (loading) {
        return <p>Loading your saved resources...</p>;
    }

    return (
        <main className="savedPage">
            <Navbar />

            <section className="savedHeader">
                <p className="savedEyebrow">YOUR COLLECTION</p>
                <h1>Saved Resources</h1>
            </section>

            {error && <p className="savedError">{error}</p>}

            {resources.length === 0 ? (
                <section className="savedEmpty">
                    <h2>No saved resources yet.</h2>

                    <button onClick={() => navigate("/explore")}>
                        Explore Resources
                    </button>
                </section>
            ) : (
                <section className="savedGrid">

                    {resources.map(resource => (
                        <article
                            className="savedCard"
                            key={resource.id}
                        >
                            <div className="savedCardInfo">
                                <span className="savedCategory">
                                    {resource.category}
                                </span>

                                <h2>{resource.name}</h2>

                                <p>{resource.description}</p>

                                <p className="savedLocation">
                                    {resource.location}
                                </p>
                            </div>

                            <div className="savedCardActions">
                                <button
                                    onClick={() =>
                                        navigate(`/resource/${resource.id}`)
                                    }
                                >
                                    View Resource ↗
                                </button>

                                <button
                                    className="removeSaved"
                                    onClick={() =>
                                        removeResource(resource.id)
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        </article>
                    ))}

                </section>
            )}

        </main>
    );
}

export default SavedResources;
