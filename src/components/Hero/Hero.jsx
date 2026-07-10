import "./Hero.css";
import { ArrowRight } from "lucide-react";
import heroPhones from "../../assets/hero-phones.png";
import { useEffect, useState } from "react";
import supabase from "../../lib/supabase";

function Hero() {

  const [stats, setStats] = useState({
    drivers: 150,
    owners: 100,
    fleets: 50,
  });

  useEffect(() => {
    getCounts();
  }, []);

  async function getCounts() {
    const { data, error } = await supabase
      .from("waitlist")
      .select("role");

    if (error) {
      console.log(error);
      return;
    }

    const drivers =
      data.filter((user) => user.role === "driver").length;

    const owners =
      data.filter((user) => user.role === "owner").length;

    const fleets =
      data.filter((user) => user.role === "fleet").length;

    setStats({
      drivers: 150 + drivers,
      owners: 100 + owners,
      fleets: 50 + fleets,
    });
  }


  return (
    <section id="hero" className="hero">
      <div className="container hero-container">

        {/* Left Side */}

        <div className="hero-content">

          <div className="hero-badge">
            <span className="dot"></span>
            <span>Now boarding — Founding Community</span>
          </div>

          <h1 className="hero-title">
            Need a car to start earning as a driver?
          </h1>

          <p className="hero-description">
            GearLink is a trusted platform connecting verified drivers with
            vehicle owners and fleet operators — so you can earn with confidence.
          </p>

          <div className="hero-stats">

            <div className="hero-stat">
              <h3>{stats.drivers}+</h3>
              <p>Drivers joined</p>
            </div>

            <div className="hero-divider"></div>

            <div className="hero-stat">
              <h3>{stats.owners}+</h3>
              <p>Vehicle owners joined</p>
            </div>

            <div className="hero-divider"></div>

            <div className="hero-stat">
              <h3>{stats.fleets}+</h3>
              <p>Fleet owners joined</p>
            </div>

          </div>

          <a href="#waitlist" className="hero-btn">
            Join the waiting list
            <ArrowRight size={18} />
          </a>

        </div>

        {/* Right Side */}

        <div className="hero-image">

          <img
            src={heroPhones}
            alt="GearLink App"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;