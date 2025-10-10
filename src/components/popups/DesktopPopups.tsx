import Popup from "./PopUp";

type DesktopPopups = {
  tab: string;
  closePopup: () => void;
};

export default function DesktopPopups(props: DesktopPopups) {
  return (
    <>
      {props.tab === "career" && (
        <Popup
          name={"Career"}
          position={{
            top: "25%",
            left: "4%",
            width: "400px",
            height: "420px",
          }}
          onClose={() => props.closePopup()}
        />
      )}
      {props.tab === "qualifications" && (
        <Popup
          name={"Education"}
          position={{
            top: "16%",
            left: "7%",
            width: "400px",
            height: "280px",
          }}
          onClose={() => props.closePopup()}
        />
      )}
      {props.tab === "qualifications" && (
        <Popup
          name={"Technologies"}
          position={{
            top: "30%",
            left: "52%",
            width: "600px",
            height: "400px",
          }}
          onClose={() => props.closePopup()}
        />
      )}
      {props.tab === "contact" && (
        <Popup
          name={"Contact"}
          position={{
            top: "55%",
            left: "19%",
            width: "850px",
            height: "250px",
          }}
          onClose={() => props.closePopup()}
        />
      )}
      {props.tab === "projects" && (
        <Popup
          position={{
            top: "22%",
            left: "65%",
            width: "400px",
            height: "480px",
          }}
          name={"Projects"}
          onClose={() => props.closePopup()}
        />
      )}
      {props.tab === "about" && (
        <Popup
          position={{
            top: "16%",
            left: "30%",
            width: "520px",
            height: "350px",
          }}
          name={"About"}
          onClose={() => props.closePopup()}
        />
      )}
    </>
  );
}
