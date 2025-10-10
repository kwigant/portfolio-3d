import Image from "next/image";
import "@/styles/globals.scss";

export default function PopupContact() {
  function copyToClip(copyText: string) {
    navigator.clipboard.writeText(copyText);
    alert("Copied Email to Clipboard: " + copyText);
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h2 style={{ marginBottom: 4 }}>Let&apos;s Get in Touch</h2>

      <div className="row" style={{ alignItems: "center" }}>
        <div className="landing-img-container">
          <Image
            className="landing-img-mobile"
            src="/visuals/kw-img.jpg"
            width={180}
            height={180}
            alt="profile"
          />
        </div>
        <div className="column" style={{ marginLeft: 24 }}>
          <p style={{ marginBottom: 0, marginTop: 12 }}>
            I&apos;m a full-stack engineer, UX designer, and cybersecurity
            graduate student, currently focused on part-time and freelance
            opportunities, while remaining open to the right full-time role in
            tech.
          </p>
          <p style={{ fontSize: 15, marginBottom: 0 }}>
            If you&apos;re looking for a website, an application, or simply have
            questions about my work, feel free to reach out — I’d be happy to
            connect and explore how we can collaborate!
          </p>
          <div className="row">
            <div className="row">
              <Image
                src={"/icons/linkedin.svg"}
                width={24}
                height={24}
                style={{marginBottom: 4}}
                alt={"linkedin"}
              />
              <a href={'https://linkedin.com/in/kirsten-wigant'} style={{ color: 'black', marginLeft: 8, marginRight: 24, fontSize: 15 }}>
                linkedin.com/in/kirsten-wigant
              </a>
            </div>
            <div className="row">
              <Image
                src={"/icons/email.svg"}
                width={24}
                height={24}
                alt={"email"}
              />
              <p
                onClick={() => copyToClip("kirsten.wigant@gmail.com")}
                style={{
                  marginLeft: 8,
                  fontSize: 15,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                kirsten.wigant@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
