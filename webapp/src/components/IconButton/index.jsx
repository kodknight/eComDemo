import { Link } from "react-router-dom";
import "./iconButton.scss";
function IconButton({
  Icon,
  onClick,
  type = "button",
  link,
  className = "",
  ...rest
}) {
  const onClickWrapper = (clickEvent) => {
    if (onClick) onClick(clickEvent);
  };
  return type === "button" ? (
    <button {...rest} className={`icon-button ${className}`} onClick={onClickWrapper}>
      <Icon />
    </button>
  ) : (
    <Link
      className={!className ? "icon-button" : `${className} icon-button`}
      to={link}
    >
      <Icon />
    </Link>
  );
}

export default IconButton;
