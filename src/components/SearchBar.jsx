import "../style/search.css";
import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';

function Search({ onSelect }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            setError('');
            setLoading(false);
            return;
        }

        const delaySearch = setTimeout(async () => {
            setLoading(true);
            setError('');

            const { data, error } = await supabase
                .rpc('search_resources', {
                    search_query: query.trim()
                });

            if (error) {
                console.error('Search error:', error);
                setError('Unable to search resources.');
                setResults([]);
            } else {
                setResults(data || []);
            }

            setLoading(false);
        }, 300);

        return () => clearTimeout(delaySearch);

    }, [query]);

    return (
        <div className="search-container">

            <div className="search-input">
                <input
                    type="text"
                    placeholder="Search for resources..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search resources"
                />

                {query && (
                    <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>

            {loading && (
                <p className="search-status">
                    Searching...
                </p>
            )}

            {error && (
                <p className="search-error">
                    {error}
                </p>
            )}

            {!loading && query.trim() && results.length === 0 && !error && (
                <p className="search-status">
                    No resources found.
                </p>
            )}

            {results.length > 0 && (
                <div className="search-results">

                    {results.map((resource) => (
                        <div
                            key={resource.id}
                            className="search-result"
                            onClick={() => onSelect?.(resource)}
                            role={onSelect ? 'button' : undefined}
                            tabIndex={onSelect ? 0 : undefined}
                        >
                            <h3>{resource.name}</h3>

                            <p>{resource.category}</p>

                            <p>{resource.location}</p>

                            <p className="result-description">
                                {resource.description}
                            </p>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Search;
