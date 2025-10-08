import "./App.css";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Title from "./components/Title";
import TimeZoneCard from "./components/TimeZoneCard";

function App() {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return (
        <div className="app-main-container">
            <Header />
            <Banner />
            <div className="main-content">
                <Title />
                <div className="top-timezones">
                    <div className="top-timezones-grid">
                        <div className="empty-cell"></div>
                        <TimeZoneCard
                            timezone="Arizona"
                            color="#5f33d9"
                            timezoneCode="America/Phoenix"
                        />
                        <TimeZoneCard
                            timezone="Your Location"
                            color="#c1c1c2"
                            timezoneCode={userTimezone}
                        />
                        <div className="empty-cell"></div>
                        <TimeZoneCard
                            timezone="Pacific"
                            color="#fdd503"
                            timezoneCode="America/Los_Angeles"
                        />
                        <TimeZoneCard
                            timezone="Mountain"
                            color="#87cce9"
                            timezoneCode="America/Denver"
                        />
                        <TimeZoneCard
                            timezone="Central"
                            color="#fc9e78"
                            timezoneCode="America/Chicago"
                        />
                        <TimeZoneCard
                            timezone="Eastern"
                            color="#35cc33"
                            timezoneCode="America/New_York"
                        />
                    </div>
                </div>
                <div className="timezonemap-container">
                    <img
                        src="/timezonemap.png"
                        alt="Map showing the timezones"
                    />
                </div>
                <div className="bottom-timezones">
                    <div className="bottom-timezones-grid">
                        <TimeZoneCard
                            timezone="Alaska"
                            color="#b1d9e5"
                            timezoneCode="America/Anchorage"
                        />
                        <TimeZoneCard
                            timezone="Hawaii"
                            color="#91e9e4"
                            timezoneCode="Pacific/Honolulu"
                        />
                        <div className="empty-cell"></div>
                        <div className="empty-cell"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
