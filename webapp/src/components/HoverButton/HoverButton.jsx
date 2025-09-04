import IconButton from '../IconButton'
import "./hoverButton.scss"
const HoverButton = ({...rest}) => {
  return (
    <IconButton
          {...rest}
          className="hover-button"
        />
  )
}

export default HoverButton