import { useRef, useState } from "react";
import Navbar from "./Navbar";
import CarScrollSequence from "./CarScrollSequence";


const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzkImmoyi7g4wQ7SMZwVqF-TnOSsYuEHviUwoz3vDfX-7wfUhdlLR_tw4No2qwapT4F/exec";

/* ------------------------------------------------------------------ */
/*  EDIT YOUR COURSE DETAILS HERE                                      */
/* ------------------------------------------------------------------ */


const COURSE = {
  name: "Arduino Robotics for Students",
  headline: "Build your own robot car, from the first LED to the final drive.",
  startDate: "07/01/2027",
  schedule: "Saturdays 9:00 AM – 12:00 PM",
  duration: "8 weeks",
  mode: "Online",
  venue: "",
  phone: "+94 71 123 4567",
  whatsapp: "9471234567", // digits only, with country code, no +
  email: "you@example.com",
  mapEmbedUrl: "", // paste the Google Maps "Embed a map" src URL here
};

const WEEKS = [
  { w: "Week 1", t: "Meet Arduino", d: "Boards, breadboards, and your first blinking LED." },
  { w: "Week 2", t: "Inputs & outputs", d: "Buttons, buzzers, and reading simple signals." },
  { w: "Week 3", t: "Sensors", d: "Ultrasonic distance sensing and light sensors." },
  { w: "Week 4", t: "Motors", d: "DC motors, servos, and the motor driver." },
  { w: "Week 5", t: "Assemble the car", d: "Chassis, wiring, and power." },
  { w: "Week 6", t: "Make it drive", d: "Code movement, steering, and obstacle avoidance." },
  { w: "Week 7–8", t: "Final project", d: "Customise your robot and show it off." },
];

const PROJECTS = ["Blinking light show", "Distance alarm", "Servo sweeper", "Obstacle-avoiding robot car"];

const PRICING = [
  { label: "Course fee", value: "Rs. 8,000" },
  { label: "Kit included?", value: "Yes " },
  { label: "Payment methods", value: "Bank transfer" },
  { label: "Discounts", value: "" },
];

const FAQS = [
  { q: "Do I need coding knowledge?", a: "No. We start from zero and teach the code step by step." },
  { q: "Do I need a laptop?", a: "[Answer: e.g. We provide laptops / please bring your own.]" },
  { q: "What if I miss a class?", a: "[Answer: e.g. We'll share notes and arrange a catch-up.]" },
  { q: "Can I take the kit home?", a: "[Answer]" },
];

/* ------------------------------------------------------------------ */
/*  Shared styles                                                      */
/* ------------------------------------------------------------------ */
const sectionStyle = (last = false, tall = true) => ({
  minHeight: tall ? "85vh" : "auto",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  borderBottom: last ? "none" : "1px solid #e5e7eb",
  paddingBlock: "100px",
});
const eyebrow = { fontSize: "0.85rem", fontWeight: 600, color: "#6b7280" };
const h2 = { fontSize: "2rem", margin: "8px 0 12px" };
const body = { color: "#374151", lineHeight: 1.6 };
const card = {
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: "16px 18px",
  background: "#fff",
};
const btn = {
  display: "inline-block",
  background: "#09090b",
  color: "#fff",
  padding: "12px 22px",
  borderRadius: 999,
  fontWeight: 600,
  textDecoration: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "1rem",
};
const input = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #d1d5db",
  borderRadius: 8,
  fontSize: "1rem",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

function Field({ label, children }) {
  return (
    <label style={{ display: "block", fontSize: "0.9rem", fontWeight: 600, color: "#374151" }}>
      {label}
      <div style={{ marginTop: 6, fontWeight: 400 }}>{children}</div>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {FAQS.map((f, i) => (
        <div key={f.q} style={card}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
            style={{
              all: "unset",
              cursor: "pointer",
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 600,
            }}
          >
            {f.q}
            <span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p style={{ ...body, margin: "10px 0 0" }}>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Registration form                                                  */
/* ------------------------------------------------------------------ */
function RegisterForm() {
  const [sent, setSent] = useState(false);

  
  const [status, setStatus] = useState("idle"); // idle | sending | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(new FormData(form)),
      });
      setSent(true);
    } catch {
      setStatus("error");
    }
  };;

  if (sent) {
    return (
      <div style={card}>
        <h3 style={{ margin: "0 0 6px" }}>Thank you!</h3>
        <p style={{ ...body, margin: 0 }}>We've received your registration and will contact the parent or guardian soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 14 }}>
      <Field label="Student's full name">
        <input style={input} name="studentName" required />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Field label="Age / Grade">
          <input style={input} name="ageGrade" required />
        </Field>
        <Field label="School">
          <input style={input} name="school" required />
        </Field>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Field label="Parent / guardian name">
          <input style={input} name="guardianName" required />
        </Field>
        <Field label="Parent / guardian phone">
          <input style={input} name="guardianPhone" type="tel" required />
        </Field>
      </div>
      <Field label="Email">
        <input style={input} name="email" type="email" required />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Field label="Preferred batch">
          <select style={input} name="batch" required defaultValue="">
            <option value="" disabled>Select…</option>
            <option>[Batch 1]</option>
            <option>[Batch 2]</option>
          </select>
        </Field>
        <Field label="Previous experience">
          <select style={input} name="experience" defaultValue="None">
            <option>None</option>
            <option>Some</option>
          </select>
        </Field>
      </div>
      <label style={{ display: "flex", gap: 10, ...body, fontSize: "0.9rem" }}>
        <input type="checkbox" name="consent" required style={{ marginTop: 4 }} />
        <span>
          I'm the parent/guardian (or I'm 18+) and I agree to be contacted about this course. Details are used
          only for course communication.
        </span>
      </label>
      <button type="submit" style={{ ...btn, justifySelf: "start" }}>
        Submit registration
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */
export default function App() {
  const showcaseRef = useRef(null);

  return (
    <main style={{ background: "#ffffff", color: "#09090b", fontFamily: "sans-serif" }}>
      <Navbar />

      <div ref={showcaseRef} style={{ display: "flex", width: "100%" }}>
        {/* Left: fixed car */}
        <div style={{ width: "40%", flexShrink: 0 }}>
          <CarScrollSequence containerRef={showcaseRef} />
        </div>

        {/* Right: scrolling content */}
        <div style={{ width: "60%", padding: "40px 48px 140px", boxSizing: "border-box" }}>

          {/* 1. HERO & ENROLLMENT HOOK */}
          <section id="home" style={sectionStyle()}>
            <span style={eyebrow}>{COURSE.name}</span>
            <h1 style={{ fontSize: "2.6rem", lineHeight: 1.1, margin: "10px 0 16px" }}>{COURSE.headline}</h1>
            <p style={body}>Scroll down and watch the robot car come apart, piece by piece.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "20px 0 24px" }}>
              {[
                ["Starts", COURSE.startDate],
                ["Schedule", COURSE.schedule],
                ["Duration", COURSE.duration],
                ["Mode", COURSE.mode],
              ].map(([k, v]) => (
                <div key={k} style={card}>
                  <div style={{ ...eyebrow, fontSize: "0.75rem" }}>{k.toUpperCase()}</div>
                  <div style={{ fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
            <div>
              <a href="#register" style={btn}>Register now</a>
            </div>
          </section>

          {/* 2. COURSE OVERVIEW */}
          <section id="about" style={sectionStyle()}>
            <span style={eyebrow}>01 / ABOUT THE COURSE</span>
            <h2 style={h2}>What is this course?</h2>
            <p style={body}>
              A hands-on introduction to electronics and programming. Students learn by building real circuits and
              finish by assembling and programming their own Arduino robot car. [Add 1–2 sentences about your
              teaching style.]
            </p>
            <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
              <div style={card}><strong>Who it's for:</strong> students above aged 12</div>
              <div style={card}><strong>Beginners welcome:</strong> no coding or electronics experience needed.</div>
            </div>
          </section>

          {/* 3 & 5. SYLLABUS, PROJECTS, INSTRUCTOR */}
          <section id="courses" style={sectionStyle(false, false)}>
            <span style={eyebrow}>02 / SYLLABUS</span>
            <h2 style={h2}>Week by week</h2>
            <div style={{ display: "grid", gap: 10 }}>
              {WEEKS.map((x) => (
                <div key={x.w} style={{ ...card, display: "flex", gap: 16 }}>
                  <div style={{ minWidth: 70, fontWeight: 700, color: "#6b7280" }}>{x.w}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{x.t}</div>
                    <div style={{ ...body, fontSize: "0.95rem" }}>{x.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ margin: "36px 0 12px" }}>Projects you'll build</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {PROJECTS.map((p) => (
                <span key={p} style={{ ...card, padding: "8px 14px", borderRadius: 999 }}>{p}</span>
              ))}
            </div>

            <h3 style={{ margin: "36px 0 12px" }}>Your instructor</h3>
            <div style={{ ...card, display: "flex", gap: 16, alignItems: "center" }}>
              <div
                style={{
                  width: 84, height: 84, borderRadius: "50%", background: "#f3f4f6",
                  display: "grid", placeItems: "center", color: "#9ca3af", fontSize: "0.75rem", flexShrink: 0,
                }}
              >
                Photo
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>[Your name]</div>
                <p style={{ ...body, margin: "4px 0 0", fontSize: "0.95rem" }}>
                  [Experience, qualifications, and past projects or student work.]
                </p>
              </div>
            </div>
          </section>

          {/* 4. PRICING & LOGISTICS */}
          <section id="pricing" style={sectionStyle()}>
            <span style={eyebrow}>03 / PRICING</span>
            <h2 style={h2}>Fees & what's included</h2>
            <div style={{ display: "grid", gap: 13 }}>
              {PRICING.map((p) => (
                <div key={p.label} style={{ ...card, display: "flex", justifyContent: "space-between", gap: 16 }}>
                  <span style={{ color: "#6b7280" }}>{p.label}</span>
                  <strong style={{ textAlign: "right" }}>{p.value}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* 6 & 7. REGISTRATION + FAQ */}
          <section id="register" style={sectionStyle(false, false)}>
            <span style={eyebrow}>04 / REGISTER</span>
            <h2 style={h2}>Reserve a seat</h2>
            <p style={{ ...body, marginBottom: 20 }}>Fill in the form and we'll get back to you.</p>
            <RegisterForm />

            <h3 style={{ margin: "48px 0 12px" }} id="faq">Questions before you sign up?</h3>
            <Faq />
          </section>

          {/* 8. CONTACT & LOCATION */}
          <section id="contact" style={sectionStyle(true, false)}>
            <span style={eyebrow}>05 / CONTACT</span>
            <h2 style={h2}>Talk to us</h2>
            <div style={{ display: "grid", gap: 10 }}>
              <div style={card}><strong>Phone:</strong> {COURSE.phone}</div>
              <div style={card}>
                <strong>WhatsApp:</strong>{" "}
                <a href={`https://wa.me/${COURSE.whatsapp}`} target="_blank" rel="noreferrer">Chat with us</a>
              </div>
              <div style={card}><strong>Email:</strong> {COURSE.email}</div>
              <div style={card}><strong>Venue:</strong> {COURSE.venue}</div>
            </div>
         
          </section>
        </div>
      </div>
    </main>
  );
}