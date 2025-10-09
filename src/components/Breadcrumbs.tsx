export default function Breadcrumbs() {
    return (
        <nav className="core-breadcrumb" aria-label="Breadcrumb navigation">
            <ol className="core-breadcrumb-wrapper">
                <li>
                    <a
                        href="#"
                        className="core-breadcrumb-link"
                        aria-label="Home"
                    >
                        <div className="core-breadcrumb-icon">
                            <span className="material-icons" aria-hidden="true">
                                home
                            </span>
                        </div>
                    </a>
                </li>
                <li className="core-breadcrumb-separator" aria-hidden="true">
                    <span className="material-icons">chevron_right</span>
                </li>
                <li>
                    <a
                        href="#"
                        className="core-breadcrumb-link"
                        aria-label="General Information"
                    >
                        <div>General Information</div>
                    </a>
                </li>
                <li className="core-breadcrumb-separator" aria-hidden="true">
                    <span className="material-icons">chevron_right</span>
                </li>
                <li>
                    <a
                        href="#"
                        className="core-breadcrumb-link"
                        aria-current="page"
                        aria-label="Current page: GCU Time Zone Map"
                    >
                        <div>GCU Time Zone Map</div>
                    </a>
                </li>
            </ol>
        </nav>
    );
}
