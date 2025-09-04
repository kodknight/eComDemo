
import "./notFound.scss"
export const NotFound = ({title,desc,className="",children,...rest}) => {
    return (
        <div className={`not-found ${className}`} {...rest}>
            <header>
                {children&&children}
            </header>
            <footer>
                <h1>{title}</h1>
                <p>{desc}</p>
            </footer>
        </div>
    )
}
