import "../components/Button.css";

const Button = ({ id, text, type = "button", action }) => {
  return (
    <button id={id} type={type} onClick={action}>
      {text}
    </button>
  );
};

export default Button;