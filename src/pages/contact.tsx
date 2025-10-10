import MobileHeader from "@/components/mobile/MobileHeader";
import "@/styles/contact.scss";
import Image from "next/image";

export default function Contact() {

  return (
    <div className="contact">
      <MobileHeader />
      <>
           <div className={"contact"}>
             <div className="contact-img">
               <Image
                 className="landing-img-mobile"
                 src="/visuals/kw-img.jpg"
                 width={140}
                 height={140}
                 alt="profile"
               />
             </div>
                <h2>Let&apos;s Get in Touch</h2>

             <div className="contact-column">
               <p style={{  marginBottom: 0, marginTop: 12 }}>
            I&apos;m a full-stack engineer, UX designer, and cybersecurity
            graduate student, currently focused on part-time and freelance
            opportunities, while remaining open to the right full-time role in tech.
          </p>
          <p style={{ fontSize: 14, marginBottom: 0, }}>
            If you&apos;re looking for a website, an application, or simply have
            questions about my work, feel free to reach out — I’d be happy to
            connect and explore how we can collaborate!
          </p>
               <div className="contact-row">
                 <div className="row">
                   <Image
                     src={"/icons/linkedin.svg"}
                     width={24}
                     height={24}
                     alt={"linkedin"}
                   />
                   <p style={{ marginLeft: 8, marginRight: 24, fontSize: 14, }}>linkedin.com/in/kirsten-wigant</p>
                 </div>
                 <div className="row">
                   <Image
                     src={"/icons/email.svg"}
                     width={24}
                     height={24}
                     alt={"email"}
                   />
                   <p onClick={() => {navigator.clipboard.writeText('kirsten.wigant@gmail.com')}}
 style={{ marginLeft: 8, fontSize: 14, }}>kirsten.wigant@gmail.com</p>
                 </div>
               </div>
             </div>
           </div>
         </>
    </div>
  );
}
