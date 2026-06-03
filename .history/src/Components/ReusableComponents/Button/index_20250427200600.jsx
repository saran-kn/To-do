import "./Button.css"

const Button=(props)=>{

    const{
        buttonName="",
        type="button",
        className="",
        handleClick=()=>{},
        disable=false
    }=props

    return <button type={type} className={`button ${className}`} onClick={handleClick} disabled={disable}>{buttonName}</button>
}

export default Button