
import { LuRefreshCw } from "react-icons/lu";
import "./button.scss"
function Button({text,Icon,iconDirection="left",className,type="button",onClick,isLoading=false,...rest}) {
  return (
      <button className={`${className?className+" ":""}button`} type={type} onClick={onClick} {...rest}>
          {iconDirection==="left"&&(!isLoading?Icon&&<Icon />:<LuRefreshCw />)}
          {!isLoading?text&&text:"Loading"}
          {iconDirection!=="left"&&(!isLoading?Icon&&<Icon />:<LuRefreshCw />)}

      </button>
  );
}

export default Button;
