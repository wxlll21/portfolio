import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill out all fields");
      return;
    }

    setError("");
    alert("Message sent!");
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Contact Me</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          style={{ padding: "10px", width: "250px" }}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <br /><br />

        <input
          type="email"
          placeholder="Email"
          style={{ padding: "10px", width: "250px" }}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        <br /><br />

        <textarea
          placeholder="Message"
          style={{ padding: "10px", width: "250px", height: "100px" }}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
        />
        <br /><br />

        <button style={{ padding: "10px 20px" }}>
          Send
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginTop: "30px" }}>
        <p>Or reach me here:</p>
        <a
          href="https://github.com/wxlll21"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#60a5fa" }}
        >
          GitHub
        </a>
      </div>
    </div>
  );
}

export default Contact;