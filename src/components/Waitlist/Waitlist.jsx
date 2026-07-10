import "./Waitlist.css";
import { useState } from "react";
import {
  Car,
  CarFront,
  Building2,
  Sparkles,
  Rocket,
  ArrowRight,
} from "lucide-react";
import supabase from "../../lib/supabase";

function Waitlist() {
  const [selected, setSelected] = useState("driver");

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    city: "",
    challenge: "",
  });

  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  const { error } = await supabase
    .from("waitlist")
    .insert([
      {
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        role: selected,
        city: formData.city,
        challenge: formData.challenge,
      },
    ]);

  if (error) {
    alert(error.message);
    return;
  }

  alert("🎉 Welcome! You're now a GearLink Founding Member.");

  setFormData({
    full_name: "",
    email: "",
    phone: "",
    city: "",
    challenge: "",
  });

  setSelected("driver");
};

  return (
    <section id="waitlist" className="waitlist">
      <div className="container">
        <div className="waitlist-card">
          {/* Header */}
          <div className="waitlist-header">
            <div className="waitlist-badge">
              <Rocket size={14} />
              <span>Founding Community</span>
            </div>

            <h2>Join the waiting list</h2>

            <p>
              Get early access when we launch and lock in Founding Member perks.
            </p>
          </div>

          {/* Form Body */}
          <div className="waitlist-body">
            <p className="joining-label">I'm joining as</p>

            {/* Selection Cards */}
            <div className="join-grid">
              <div
                className={`join-card ${
                  selected === "driver" ? "active" : ""
                }`}
                onClick={() => setSelected("driver")}
              >
                <div className="join-icon">
                  <Car size={20} />
                </div>

                <div className="join-content">
                  <h4>I want to drive</h4>
                  <p>
                    Access vehicles for Uber, Bolt, inDrive & delivery
                  </p>
                </div>
              </div>

              <div
                className={`join-card ${
                  selected === "owner" ? "active" : ""
                }`}
                onClick={() => setSelected("owner")}
              >
                <div className="join-icon">
                  <CarFront size={20} />
                </div>

                <div className="join-content">
                  <h4>I own a vehicle</h4>
                  <p>Earn from your car with a verified driver</p>
                </div>
              </div>

              <div
                className={`join-card ${
                  selected === "fleet" ? "active" : ""
                }`}
                onClick={() => setSelected("fleet")}
              >
                <div className="join-icon">
                  <Building2 size={20} />
                </div>

                <div className="join-content">
                  <h4>I run a fleet</h4>
                  <p>Recruit verified drivers, faster</p>
                </div>
              </div>

              <div
                className={`join-card ${
                  selected === "curious" ? "active" : ""
                }`}
                onClick={() => setSelected("curious")}
              >
                <div className="join-icon">
                  <Sparkles size={20} />
                </div>

                <div className="join-content">
                  <h4>Just curious</h4>
                  <p>Follow along as we launch</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form className="waitlist-form" onSubmit={handleSubmit}>              
              <div className="form-grid">
                <div className="input-group">
                  <label>
                    Full name <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Thabo Mokoena"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>
                    Email <span>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Phone (optional)</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+27..."
                  />
                </div>

                <div className="input-group">
                  <label>City (optional)</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Johannesburg"
                  />
                </div>
              </div>

              <div className="input-group textarea-group">
                <label>Anything to add? (optional)</label>
                <textarea
                  rows="5"
                  name="challenge"
                  value={formData.challenge}
                  onChange={handleChange}
                  placeholder="Tell us about your biggest challenge..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Join the waiting list
                <ArrowRight size={18} />
              </button>

              <p className="form-note">
                We'll only email you about GearLink launch updates. No spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Waitlist;