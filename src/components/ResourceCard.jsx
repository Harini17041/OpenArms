import { useNavigate } from "react-router-dom";

function ResourceCards() {
    return(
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
    )
}

export default ResourceCards;