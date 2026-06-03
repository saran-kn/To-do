import "./Button.css"

const Button=(props)=>{

    const{
        buttonName="",
        type="button",
        className="",
        handleClick=()=>{},
        isDisabled=false,
        name=""
    }=props

    return <button type={type} className={`button ${className}`} onClick={handleClick} name={name} disabled={isDisabled}>{buttonName}</button>
}

export default Button