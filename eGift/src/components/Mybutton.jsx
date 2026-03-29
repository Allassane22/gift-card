import "../CSS/App.css";
export default function Mybutton({ text, className, Button, onClick }) {
  return (
    <>
      <button
        className={`${Button === "isButton" ? "button" : Button === "nav" ? "nav" : "buy-button"}  ${className}`}
        onClick={onClick}
      >
        {text}
      </button>
    </>
  );
}
