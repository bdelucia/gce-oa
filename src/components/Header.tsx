import { useState, useEffect, useRef } from "react";

export default function Header() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    return (
        <div
            data-animation="default"
            data-collapse="medium"
            data-duration="400"
            data-easing="ease"
            data-easing2="ease"
            role="banner"
            className="core-nav"
        >
            <div className="core-navbar core-white core-padding-x-16">
                <div className="core-nav-container">
                    <div className="core-nav-brand">
                        <a href="#" className="core-nav-logo">
                            <img
                                src={"/gcu-logo.png"}
                                loading="lazy"
                                width="124"
                                alt="Grand Canyon University Logo"
                                className="core-logo"
                            />
                        </a>
                    </div>
                    <div className="core-nav-content">
                        <div
                            ref={dropdownRef}
                            data-hover="false"
                            data-delay="0"
                            className="core-user-dropdown"
                        >
                            <div
                                className="core-user-dropdown-toggle core-padding-left-16 core-padding-right-48"
                                id="dropdown-toggle-2"
                                aria-controls="dropdown-list-2"
                                aria-haspopup="menu"
                                aria-expanded={isDropdownOpen}
                                role="button"
                                tabIndex={0}
                                onClick={toggleDropdown}
                            >
                                <div className="core-avatar">
                                    <img
                                        src="https://assets-global.website-files.com/63b5ed9a1215b25733c27225/63fe74c95a9be78cf408138d_Avatar%2005.png"
                                        loading="lazy"
                                        alt="User avatar image"
                                        className="core-avatar-image"
                                    />
                                </div>
                                <div className="core-user-dropdown-text">
                                    <div className="core-text-small">
                                        Bobby DeLucia
                                    </div>
                                    <div className="core-caption">cool guy</div>
                                </div>
                                <div className="core-user-dropdown-icon">
                                    <span className="material-icons">
                                        expand_more
                                    </span>
                                </div>
                            </div>
                            <nav
                                className={`core-dropdown-list ${
                                    isDropdownOpen ? "open" : ""
                                }`}
                                id="dropdown-list-2"
                                aria-labelledby="dropdown-toggle-2"
                            >
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    tabIndex={0}
                                >
                                    Account settings
                                </a>
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    tabIndex={0}
                                >
                                    Support
                                </a>
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    tabIndex={0}
                                >
                                    License
                                </a>
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    tabIndex={0}
                                >
                                    Sign Out
                                </a>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
