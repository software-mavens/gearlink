import "./Stats.css";

function Stats() {
  return (
    <section className="stats">

      <div className="stats-card">

        <div className="stat">
          <h2>250+</h2>
          <p>Drivers waiting</p>
        </div>

        <div className="divider"></div>

        <div className="stat">
          <h2>50+</h2>
          <p>Fleet owners signed up</p>
        </div>

        <div className="divider"></div>

        <div className="stat">
          <h2>4</h2>
          <p>Cities onboarding</p>
        </div>

      </div>

    </section>
  );
}

export default Stats;