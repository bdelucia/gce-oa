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

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            event.stopPropagation();
            toggleDropdown();
        }
        if (event.key === "Escape" && isDropdownOpen) {
            event.preventDefault();
            setIsDropdownOpen(false);
        }
    };

    return (
        <header
            data-animation="default"
            data-collapse="medium"
            data-duration="400"
            data-easing="ease"
            data-easing2="ease"
            className="core-nav"
        >
            <div className="core-navbar core-white core-padding-x-16">
                <div className="core-nav-container">
                    <div className="core-nav-brand">
                        <a
                            href="#"
                            className="core-nav-logo"
                            aria-label="Grand Canyon University Home"
                        >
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
                                aria-label="User menu - Bobby DeLucia"
                                role="button"
                                tabIndex={0}
                                onClick={toggleDropdown}
                                onKeyDown={handleKeyDown}
                            >
                                <div className="core-avatar" aria-hidden="true">
                                    <img
                                        src="https://assets-global.website-files.com/63b5ed9a1215b25733c27225/63fe74c95a9be78cf408138d_Avatar%2005.png"
                                        loading="lazy"
                                        alt="Bobby DeLucia avatar"
                                        className="core-avatar-image"
                                    />
                                </div>
                                <div
                                    className="core-user-dropdown-text"
                                    aria-hidden="true"
                                >
                                    <div className="core-text-small">
                                        Bobby DeLucia
                                    </div>
                                    <div className="core-caption">cool guy</div>
                                </div>
                                <div
                                    className="core-user-dropdown-icon"
                                    aria-hidden="true"
                                >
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
                                role="menu"
                            >
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    role="menuitem"
                                    aria-label="Account settings"
                                >
                                    Account settings
                                </a>
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    role="menuitem"
                                    aria-label="Support"
                                >
                                    Support
                                </a>
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    role="menuitem"
                                    aria-label="License"
                                >
                                    License
                                </a>
                                <a
                                    href="#"
                                    className="core-dropdown-list-item core-dropdown-link core-padding-12 core-padding-x-16"
                                    role="menuitem"
                                    aria-label="Sign Out"
                                >
                                    Sign Out
                                </a>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
