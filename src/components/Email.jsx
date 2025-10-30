import React, { useState, useEffect, Suspense } from "react";

const Email = () => {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [CardComponent, setCardComponent] = useState(null);

  useEffect(() => {
    // ✅ Dynamically load hostapp/Card without Webpack seeing the import
    const loadHostCard = async () => {
      try {
        const hostapp = window.__webpack_require__
          ? await window.__webpack_require__("hostapp/Card")
          : null;
        if (hostapp) {
          setCardComponent(() => hostapp.default);
        } else {
          throw new Error("hostapp/Card not found");
        }
      } catch {
        console.warn("Host not available, using fallback Card...");
        // ✅ Fallback component for standalone build
        setCardComponent(() => (props) => (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "20px",
              maxWidth: "400px",
              margin: "20px auto",
              background: "#fafafa",
            }}
          >
            <h3>Fallback Email Card</h3>
            <input
              type="email"
              placeholder="Recipient Email"
              value={props.email}
              onChange={(e) => props.setEmail(e.target.value)}
              style={{ display: "block", marginBottom: "10px", width: "100%" }}
            />
            <input
              type="text"
              placeholder="Subject"
              value={props.subject}
              onChange={(e) => props.setSubject(e.target.value)}
              style={{ display: "block", marginBottom: "10px", width: "100%" }}
            />
            <textarea
              placeholder="Message"
              value={props.message}
              onChange={(e) => props.setMessage(e.target.value)}
              style={{ display: "block", marginBottom: "10px", width: "100%" }}
            />
            <button
              onClick={props.handleSend}
              style={{ padding: "10px 20px", marginTop: "10px" }}
            >
              Send Email
            </button>
          </div>
        ));
      }
    };

    loadHostCard();
  }, []);

  const handleSend = () => {
    if (!email || !subject || !message) {
      alert("Please fill out all fields!");
      return;
    }
    alert(`Email sent to: ${email}\nSubject: ${subject}\nMessage: ${message}`);
    setEmail("");
    setSubject("");
    setMessage("");
  };

  if (!CardComponent) return <div>Loading Email UI...</div>;

  const Card = CardComponent;

  return (
    <Suspense fallback={<div>Loading Email UI...</div>}>
      <Card
        email={email}
        subject={subject}
        message={message}
        setEmail={setEmail}
        setSubject={setSubject}
        setMessage={setMessage}
        handleSend={handleSend}
      />
    </Suspense>
  );
};

export default Email;
