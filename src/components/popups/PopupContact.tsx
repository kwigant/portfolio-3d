import Image from "next/image";
import "@/styles/globals.scss";

export default function PopupContact() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent:'center'}}>
      <h2>Let&apos;s Get in Touch</h2>
      <div className={"column"}>

          <p >
            Whether you need a website, an app, or just have questions about my
            work, feel free to reach out. I handle both design and development
            and would love to hear from you.
          </p>
          
            <div className="row" style={{justifyContent: 'center'}}>
              <div className="row">
                <Image
                  src={"/icons/linkedin.svg"}
                  width={24}
                  height={24}
                  alt={"linkedin"}
                />
                <p style={{ marginLeft: 8, marginRight: 24 }}>LinkedIn</p>
              </div>
              <div className="row">
                <Image
                  src={"/icons/email.svg"}
                  width={24}
                  height={24}
                  alt={"email"}
                />
                <p style={{ marginLeft: 8 }}>kirsten.wigant@gmail.com</p>
              </div>
            </div>
         
        
      </div>
    </div>
  );
}
