import Image from "next/image";
import TitleCycle from "./TitleCycle";
import "@/styles/globals.scss";
import Link from "next/link";

type tab = {
  title: string;
  path: string;
};
export const tabs: tab[] = [
  { title: "Projects", path: "/projects" },
  { title: "Career", path: "/career" },
  { title: "Qualifications", path: "/qualifications" },
  { title: "About", path: "/about" },
  { title: "Contact Me", path: "/contact" },
];

export default function MobileHome() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div className="landing-img-container">
        <Image
          className="landing-img-mobile"
          src="/visuals/kw-pic-square.svg"
          width={150}
          height={150}
          alt="profile"
        />
      </div>
      <h1 style={{ marginTop: 0,marginBottom: 6 }}>Hi, I&apos;m Kirsten!</h1>
      <p style={{ textAlign: "center",marginTop: 0, marginBottom: 48 }}>
        I&apos;m a full-stack engineer and cybersecurity grad student, currently open to full-time roles and freelance opportunities in tech</p>
      <p className='small-text' style={{ textAlign: "center", }}>
        I specialize in:
      </p>
      <TitleCycle />
      <div style={{marginTop: -24}}>
        <p className={"small-text"} style={{ margin: 0, textAlign: "center" }}>
          Check out my Work:
        </p>
        <div className="landing-mobile-btns">
          {tabs.map((t, i) => {
            return (
              <Link
                href={t.path}
                className={t.title === "Contact Me" ? "filled-btn" : "outline-btn"}
                key={i}
              >
                {t.title}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
