import { credits } from "@/constants/credits-data";
import parse from "html-react-parser";
import "@/styles/globals.scss";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Credits() {
  return (
    <div className="credits">
      <Header back={true} home={true} />
      <h3 style={{ textAlign: "center", marginTop: 32 }}>
        Credit Where it&apos;s Due
      </h3>
      <p>
        All of the visuals on this website have been composed by me using Figma
        though I did use the following free icons in the construction of certain
        visuals. Here are their citations:
      </p>
      <div className="credits-grid">
        {credits.map((c, i) => {
          return (
            <div key={i} style={{ height: "fit-content", width: 400 }}>
              <div>
                <p>{c.title}:</p>
                <div style={{ textDecoration: "underline" }}>
                  {parse(c.link)}
                </div>{" "}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ width: "100%" }}>
        <Footer margin={false} />
      </div>
    </div>
  );
}
