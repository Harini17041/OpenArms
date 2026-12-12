import Navbar from "../components/Navbar"
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import "../style/Explore.css"

// Normalise text for comparisons
function normalise(value) {
    return String(value || "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function Explore() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("All locations");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const selectedCategory = searchParams.get("category") || "All";

    const categories = [
        "All",
        "Shelter",
        "Mental Health",
        "Healthcare",
        "Education",
        "Food",
        "Employment",
        "Financial assistance"
    ];

    useEffect(() => {
        async function fetchResources() {
            setLoading(true);
            setError("");

            const { data, error } = await supabase
                .from("resources")
                .select("*")
                .in("verification_status", ["approved", "verified"])
                .order("name", { ascending: true });

            if (error) {
                console.error("Supabase error:", error);
                setError(error.message);
                setResources([]);
            } else {
                setResources(data || []);
            }

            setLoading(false);
        }

        fetchResources();
    }, []);

    const locations = useMemo(() => {
        const uniqueLocations = resources
            .map(resource => resource.location)
            .filter(Boolean);

        return [
            "All locations",
            ...new Set(uniqueLocations)
        ];
    }, [resources]);

    const filteredResources = useMemo(() => {

        return resources.filter(resource => {

            const term = normalise(search);

            const searchableText = Object.values(resource)
                .filter(value =>
                    typeof value === "string" ||
                    typeof value === "number"
                )
                .map(value => normalise(value))
                .join(" ");

            const matchesSearch =
                term === "" || searchableText.includes(term);

            const matchesCategory =
                selectedCategory === "All" ||
                normalise(resource.category) ===
                normalise(selectedCategory);

            const matchesLocation =
                location === "All locations" ||
                resource.location === location;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesLocation
            );
        });

    }, [resources, search, selectedCategory, location]);

    function handleCategoryChange(category) {
        if (category === "All") {
            setSearchParams({});
        } else {
            setSearchParams({ category });
        }
    }

    function clearFilters() {
        setSearch("");
        setLocation("All locations");
        setSearchParams({});
    }

    function openResource(id) {
        navigate(`/resource/${id}`);
    }

    return (
        <main className="explorePage">

            <Navbar />
            <section className="exploreHeader">
                <h1>Explore resources.</h1>
            </section>

            <section className="exploreSearch">

                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search resources, services, keywords..."
                    aria-label="Search resources"
                />

                {search && (
                    <button
                        type="button"
                        onClick={() => setSearch("")}
                        className="clearSearch"
                    >
                        ×
                    </button>
                )}

            </section>

            <section className="exploreCategories">

                <h2>Browse categories</h2>

                <div className="categoryFilters">

                    {categories.map(category => (

                        <button
                            key={category}
                            type="button"
                            className={
                                normalise(selectedCategory) === normalise(category)
                                    ? "categoryFilter active"
                                    : "categoryFilter"
                            }
                            onClick={() => handleCategoryChange(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>

            </section>

            <section className="resourceSection">

                <div className="resourceHeading">

                    <div>
                        <p className="exploreEyebrow">
                            DISCOVER
                        </p>

                        <h2>
                            {selectedCategory === "All"
                                ? "Available resources"
                                : selectedCategory}
                        </h2>
                    </div>

                    {!loading && (
                        <p className="resourceCount">
                            {filteredResources.length} results
                        </p>
                    )}

                </div>

                <div className="resourceControls">

                    <label htmlFor="locationFilter">
                        Location:
                    </label>

                    <select
                        id="locationFilter"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    >

                        {locations.map(place => (
                            <option key={place} value={place}>
                                {place}
                            </option>
                        ))}

                    </select>

                    <button
                        type="button"
                        className="clearFilters"
                        onClick={clearFilters}
                    >
                        Clear filters
                    </button>

                </div>

                {loading && (
                    <div className="exploreMessage">
                        <p>Finding resources...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="exploreMessage errorMessage">

                        <h3>Something went wrong.</h3>

                        <p>{error}</p>

                        <button
                            onClick={() => window.location.reload()}
                        >
                            Try again
                        </button>

                    </div>
                )}

                {!loading && !error && filteredResources.length === 0 && (

                    <div className="exploreMessage">

                        <h3>No resources found.</h3>

                        <p>
                            Try another search term or adjust your filters.
                        </p>

                        <button
                            onClick={clearFilters}
                        >
                            View all resources
                        </button>

                    </div>

                )}

                {!loading && !error && filteredResources.length > 0 && (

                    <div className="resourceGrid">

                        {filteredResources.map(resource => (

                            <article
                                className="resourceCard"
                                key={resource.id}
                                onClick={() => openResource(resource.id)}
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        openResource(resource.id);
                                    }
                                }}
                            >

                                <div className="resourceCardTop">

                                    <span className="resourceCategory">
                                        {resource.category}
                                    </span>

                                    <span className="resourceArrow">
                                        ↗
                                    </span>

                                </div>


                                <h3>{resource.name}</h3>


                                <p className="resourceDescription">
                                    {resource.description ||
                                        "More information about this resource is available."}
                                </p>


                                <div className="resourceMeta">

                                    {resource.location && (
                                        <span>
                                            ⌖ {resource.location}
                                        </span>
                                    )}

                                    {resource.service_area && (
                                        <span>
                                            Service area: {resource.service_area}
                                        </span>
                                    )}

                                </div>


                                <button
                                    type="button"
                                    className="resourceView"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openResource(resource.id);
                                    }}
                                >
                                    View resource →
                                </button>

                            </article>

                        ))}

                    </div>

                )}

            </section>

        </main>
    );
}

export default Explore;
