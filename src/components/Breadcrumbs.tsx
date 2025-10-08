export default function Breadcrumbs() {
    return (
        <div className="core-breadcrumb">
            <div className="core-breadcrumb-wrapper">
                <a href="#" className="core-breadcrumb-link">
                    <div className="core-breadcrumb-icon">
                        <span className="material-icons">home</span>
                    </div>
                </a>
                <div className="core-breadcrumb-separator">
                    <span className="material-icons">chevron_right</span>
                </div>
                <a href="#" className="core-breadcrumb-link">
                    <div>General Information</div>
                </a>
                <div className="core-breadcrumb-separator">
                    <span className="material-icons">chevron_right</span>
                </div>
                <a href="#" className="core-breadcrumb-link">
                    <div>GCU Time Zone Map</div>
                </a>
            </div>
        </div>
    );
}
