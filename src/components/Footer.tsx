import "@/styles/globals.scss";
import Image from "next/image";
import Link from "next/link";
type FooterProps = {
  margin: boolean
}

export default function Footer(props: FooterProps) {
  function copyToClip(copyText: string) {
    navigator.clipboard.writeText(copyText);
    alert("Copied Email to Clipboard: " + copyText);
  }
  return (
    <footer style={{marginRight: props.margin ? 64 : 0, marginLeft: props.margin ? 64 : 0,}}>
      <p style={{ fontSize: 14 }}>
        © Kirsten Wigant 2025. All rights reserved.
      </p>
      <div className="row">
        <Link href={"/credits"} style={{color: 'black', marginRight: 12}} className="row">
         <p> Credits</p>
        </Link>
        <Link href={"https://linkedin.com/in/kirsten-wigant"} className="row">
          <Image
            src={"/icons/linkedin.svg"}
            width={18}
            height={18}
            style={{ marginBottom: 5, marginRight: 12 }}
            alt={"linkedin"}
          />
        </Link>
        <div
          onClick={() => copyToClip("kirsten.wigant@gmail.com")}
          className="row"
          style={{cursor: 'pointer'}}
        >
          <Image
            src={"/icons/email.svg"}
            width={18}
            height={18}
            alt={"email"}
          />
        </div>
      </div>
    </footer>
  );
}
