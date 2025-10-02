import "@/styles/globals.scss";
import Image from "next/image";
import Link from "next/link";

export default function PopupAbout() {
  return (
    <div className='column' style={{alignItems:'center'}} >
      <div className="landing-img-container">
          <Image
            className="landing-img-mobile"
            src="/visuals/kw-pic.svg"
            width={170}
            height={170}
            alt="profile"
          />
        </div>
      <h2 style={{margin: 0}}>About Me</h2>
       
          <p>
            In my free time I love to play music, get creative with different art mediums, and explore the outdoors! Though my favorite part of the day is returning to my cat Nessie.<br/><br/> My career journey has led me down various paths and I am excited to take on any new opportunity that comes my way! 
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
