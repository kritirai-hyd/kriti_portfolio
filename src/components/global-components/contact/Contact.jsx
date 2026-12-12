import * as React from "react";
import * as stylex from "@stylexjs/stylex";
import Heading from "@/components/shared-components/heading/Heading";
import Image from "next/image";
import address from "../../../assets/images/address.svg";
import mobile from "../../../assets/images/mobile.svg";
import email from "../../../assets/images/sending-email.svg";
const borders = { border: "1px solid rgb(233, 233, 233)" };
const field = { border: "none", margin: 0, padding: 0 };
const names = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap" };
const styles = stylex.create({
  bg: { padding: "4rem 1rem" },
  container: {
    display: "grid",
    gridTemplateColumns: { default: "1.4fr 1.1fr", "@media (max-width: 900px)": "1fr 1.5fr", "@media (max-width: 640px)": "1fr" },
    borderRadius: "10px",
    overflow: "hidden",
    color: "#000000",
    maxWidth: "1220px",
    margin: "40px auto",
    padding: "24px",
    gap: "20px",
    "@media (max-width: 480px)":{
    padding: "0px",

    }
  },
  icons: { width: "60px", height: "60px", borderRadius: "14px", backgroundColor: "#f8eafa", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "25px" },
  heading: { fontSize: "26px", fontWeight: "700", marginBottom: "4px", color: "#ffffff", lineHeight: "1.3" },
  desc: { fontSize: "14px", lineHeight: "1.8", color: "#ffffff" },
  form: { padding: "30px", display: "flex", flexDirection: "column", gap: "20px", minWidth: 0, borderRadius: "14px", backgroundColor: "#ffffff", },
  cards: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", "@media (max-width: 480px)": { gridTemplateColumns: "1fr" } },
  inputs: { display: "flex", flexDirection: "column", gap: "8px", minWidth: 0 },
  top: { fontSize: "13px", fontWeight: "600", color: "#222222" },
  input: { width: "100%", padding: "13px 14px", backgroundColor: "#fafafa", border: "1px solid #f1eaf2", borderRadius: "4px", color: "#222222", fontSize: "13px", outline: "none", transition: "all 0.25s ease", "::placeholder": { color: "#999999" } },
  select: {
    appearance: "none",
    cursor: "pointer",
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23bd45cb' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 14px center",
    paddingRight: "35px",
  },
  textarea: { minHeight: "125px", resize: "vertical", lineHeight: "1.6" },
  button: {
    alignSelf: "center",
    padding: "14px 25px",
    backgroundColor: "rgb(22 71 246)",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    transition: "all 0.25s ease",
    ":hover": { backgroundColor: "rgb(22 71 246)", transform: "translateY(-2px)", boxShadow: "0 6px 18px rgba(69, 94, 203, 0.2)" },
  },
  status: { textAlign: "center", fontSize: "13px", fontWeight: "600", color: "#15803d" },
  right: { padding: "30px 35px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "30px", borderRadius: "10px", backgroundColor: "rgb(22 71 246)", "@media (max-width: 900px)": { gridColumn: "1 / -1", flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" } },
  about: { display: "flex", gap: "13px", alignItems: "flex-start" },
  me: { width: "44px", height: "44px", padding: "9px", borderRadius: "8px", backgroundColor: "#f8eafa",marginBottom:"10px" },
  title: { fontSize: "13px", fontWeight: "700", marginBottom: "6px", color: "#ffffff" },
  details: { color: "#fffefe", fontSize: "12px", lineHeight: "1.7", overflowWrap: "anywhere", fontStyle: "normal" },
});
const details = [
  { icon: email, title: "Email", detail: "kritirai@hyd.gmail.com" },
  { icon: mobile, title: "Phone", detail: "+91 8074901738" },
  { icon: address, title: "Address", detail: "Hyderabad, India" },
];
const Contact = () => {
  const [result, setResult] = React.useState("");
  const submit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "d89c10f8-5fd3-41e5-bb97-daeec8493c47");
    try {
      const data = await (await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData })).json();
      if (data.success) {
        setResult("Form submitted successfully");
        form.reset();
      } else setResult("Error");
    } catch { setResult("Error"); }
  };
  return (
    <section aria-labelledby="contact-heading" {...stylex.props(styles.bg)}>
      <header id="contact-heading">
        <Heading heading="Let's Connect" para="Have a project in mind or looking for a developer? I'd love to hear from you. Let's discuss your ideas and create something amazing together." />
      </header>
      <main {...stylex.props(styles.container)}>
        <form aria-label="Contact form" {...stylex.props(styles.form)} onSubmit={submit}>
          <fieldset style={field} {...stylex.props(styles.cards)}>
            <legend style={names}>Name</legend>
            <div {...stylex.props(styles.inputs)}>
              <label htmlFor="firstName" {...stylex.props(styles.top)}>First Name *</label>
              <input id="firstName" {...stylex.props(styles.input)} style={borders} type="text" name="firstName" placeholder="Ex. John" autoComplete="given-name" required />
            </div>
            <div {...stylex.props(styles.inputs)}>
              <label htmlFor="lastName" {...stylex.props(styles.top)}>Last Name *</label>
              <input id="lastName" {...stylex.props(styles.input)} style={borders} type="text" name="lastName" placeholder="Ex. Doe" autoComplete="family-name" required />
            </div>
          </fieldset>
          <fieldset style={field} {...stylex.props(styles.cards)}>
            <legend style={names}>Contact Details</legend>
            <div {...stylex.props(styles.inputs)}>
              <label htmlFor="email" {...stylex.props(styles.top)}>Email Address *</label>
              <input id="email" {...stylex.props(styles.input)} style={borders} type="email" name="email" placeholder="abc@example.com" autoComplete="email" required />
            </div>
            <div {...stylex.props(styles.inputs)}>
              <label htmlFor="phone" {...stylex.props(styles.top)}>Phone Number (Optional)</label>
              <input id="phone" {...stylex.props(styles.input)} style={borders} type="tel" name="phone" placeholder="+91 9876543210" autoComplete="tel" />
            </div>
          </fieldset>
          <div {...stylex.props(styles.inputs)}>
            <label htmlFor="template" {...stylex.props(styles.top)}>How Can I Help You? *</label>
            <select id="template" {...stylex.props(styles.input, styles.select)} style={borders} name="template" defaultValue="" required>
              <option value="" disabled>Select an option</option>
              <option value="Open to Hire">Hiring Opportunity</option>
              <option value="Project / Role">Project Collaboration</option>
              <option value="Custom">Other Enquiry</option>
            </select>
          </div>
          <div {...stylex.props(styles.inputs)}>
            <label htmlFor="projectRole" {...stylex.props(styles.top)}>Project / Role (Optional)</label>
            <input id="projectRole" {...stylex.props(styles.input)} style={borders} type="text" name="projectRole" placeholder="e.g. Frontend Developer / Website Design" />
          </div>
          <div {...stylex.props(styles.inputs)}>
            <label htmlFor="message" {...stylex.props(styles.top)}>Your Message *</label>
            <textarea id="message" {...stylex.props(styles.input, styles.textarea)} style={borders} name="message" placeholder="Tell me about your project or idea..." required />
          </div>
          <button {...stylex.props(styles.button)} type="submit">Send Message ↗</button>
          {result && <output htmlFor="firstName lastName email phone template projectRole message" {...stylex.props(styles.status)}>{result}</output>}
        </form>
        <aside aria-label="Direct contact information" {...stylex.props(styles.right)}>
          <div {...stylex.props(styles.icons)}><Image src={email} width={38} height={38} alt="Email" /></div>
          <h2 {...stylex.props(styles.heading)}>Let's Work Together!</h2>
          <p {...stylex.props(styles.desc)}>Have an exciting idea or project? I'm always open to discussing new opportunities, creative projects, and ways to bring your ideas to life. Let's build something meaningful together.</p>
          <address style={{ fontStyle: "normal" }}>
            {details.map(({ icon, title, detail }) => (
              <div key={title} {...stylex.props(styles.about)}>
                <Image src={icon} width={44} height={44} alt={title} {...stylex.props(styles.me)} />
                <div>
                  <h3 {...stylex.props(styles.title)}>{title}</h3>
                  <p {...stylex.props(styles.details)}>{detail}</p>
                </div>
              </div>
            ))}
          </address>
        </aside>
      </main>
    </section>
  );
};
export default Contact;