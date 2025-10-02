import "@/styles/globals.scss";
import Link from "next/link";

export default function PopupAbout() {
  return (
    <div className='column' >
      <h2>About Me</h2>
     
          <p>
            In my free time I love to play music, get creative with different art mediums, and explore the outdoors! Though my favorite part of the day is returning to my cat Nessie.<br/><br/> My career journey has led me down various paths throughout the product development lifecycle and I am excited to take on any new opportunity that comes my way! 
          </p>
         
        <Link
          style={{ textDecoration: "none" }}
          href={"/about"}
          className="secondary-btn"
        >
          See My Story
        </Link>
      
    </div>
  );
}
