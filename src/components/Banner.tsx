import Breadcrumbs from "./Breadcrumbs";

export default function Banner() {
    return (
        <div
            className="core-banner"
            role="region"
            aria-label="Page navigation banner"
        >
            <div className="core-banner-container">
                <Breadcrumbs />
            </div>
        </div>
    );
}
