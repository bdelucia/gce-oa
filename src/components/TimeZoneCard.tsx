import { useState, useEffect } from "react";
import "../styles/timezones.css";

interface TimeZoneCardProps {
    timezone: string;
    color: string;
    timezoneCode: string; // e.g., "America/Phoenix", "America/Los_Angeles"
}

export default function TimeZoneCard({
    timezone,
    color,
    timezoneCode,
}: TimeZoneCardProps) {
    const [currentTime, setCurrentTime] = useState<string>("");

    // Function to determine if background is dark and needs light text
    const isDarkBackground = (hexColor: string) => {
        // Remove # if present
        const hex = hexColor.replace("#", "");

        // Convert to RGB
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);

        // Calculate luminance
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // Return true if dark (luminance < 0.5)
        return luminance < 0.5;
    };

    const textColor = isDarkBackground(color) ? "#ffffff" : "#333333";

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString("en-US", {
                timeZone: timezoneCode,
                hour12: true,
                hour: "numeric",
                minute: "2-digit",
            });
            setCurrentTime(timeString);
        };

        // Update immediately
        updateTime();

        // Update every second
        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, [timezoneCode]);

    return (
        <div className="timezone-card" style={{ backgroundColor: color }}>
            <h3 className="timezone-name" style={{ color: textColor }}>
                {timezone}
            </h3>
            <div className="timezone-time">{currentTime}</div>
        </div>
    );
}
