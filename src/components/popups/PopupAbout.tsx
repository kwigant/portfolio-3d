import "@/styles/globals.scss";
import Image from "next/image";
import Link from "next/link";

export default function PopupAbout() {
  return (
    <div className="column" style={{ alignItems: "center" }}>
      <h2>About Me</h2>

      <div className="row">
                 <div className="landing-img-container">

        <Image
          className="landing-img-mobile"
          src="/visuals/kw-img.jpg"
          width={180}
          height={180}
          alt="profile"
        />
</div>
        <div className="column" style={{ marginLeft: 24, maxWidth: 320 }}>
          <p>
            I&apos;m a full-stack engineer, UX designer, and cybersecurity
            graduate student, currently focused on part-time and freelance
            opportunities, while remaining open to the right full-time role in
            tech.
          </p>
        </div>
      </div>
      <p style={{fontSize: 15,}}>
        In my free time I love to play music, get creative with different art
        mediums, and explore the outdoors! Though my favorite part of the day is
        returning to my cat Nessie.
      </p>
      <Link
        style={{ textDecoration: "none" }}
        href={"/about"}
        className="secondary-btn"
      >
        See Full Story
      </Link>
    </div>
  );
}
