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
            <main
                className="main-content"
                role="main"
                aria-label="Main content"
            >
                <Title />
                <section
                    className="top-timezones"
                    aria-label="Primary United States time zones"
                >
                    <div className="top-timezones-grid">
                        <div className="empty-cell" aria-hidden="true"></div>
                        <TimeZoneCard
                            title="Arizona"
                            color="#5f33d9"
                            timezoneCode="America/Phoenix"
                        />
                        <TimeZoneCard
                            title="Your Location"
                            color="#c1c1c2"
                            timezoneCode={userTimezone}
                        />
                        <div className="empty-cell" aria-hidden="true"></div>
                        <TimeZoneCard
                            title="Pacific"
                            color="#fdd503"
                            timezoneCode="America/Los_Angeles"
                        />
                        <TimeZoneCard
                            title="Mountain"
                            color="#87cce9"
                            timezoneCode="America/Denver"
                        />
                        <TimeZoneCard
                            title="Central"
                            color="#fc9e78"
                            timezoneCode="America/Chicago"
                        />
                        <TimeZoneCard
                            title="Eastern"
                            color="#35cc33"
                            timezoneCode="America/New_York"
                        />
                    </div>
                </section>
                <figure
                    className="timezonemap-container"
                    aria-label="Visual map of United States time zones"
                >
                    <img
                        src="/timezonemap.png"
                        alt="Map showing the different time zones across the United States including Pacific, Mountain, Central, Eastern, Alaska, and Hawaii time zones"
                    />
                </figure>
                <section
                    className="bottom-timezones"
                    aria-label="Alaska and Hawaii time zones"
                >
                    <div className="bottom-timezones-grid">
                        <TimeZoneCard
                            title="Alaska"
                            color="#b1d9e5"
                            timezoneCode="America/Anchorage"
                        />
                        <TimeZoneCard
                            title="Hawaii"
                            color="#91e9e4"
                            timezoneCode="Pacific/Honolulu"
                        />
                        <div className="empty-cell" aria-hidden="true"></div>
                        <div className="empty-cell" aria-hidden="true"></div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;
