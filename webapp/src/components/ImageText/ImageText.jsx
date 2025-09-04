import './imageText.scss'

export const ImageText = ({image,text}) => {
  return (
    <div className='image-text'>
        <img src={image} alt=""/>
        <span>{text}</span>
    </div>
  )
}
