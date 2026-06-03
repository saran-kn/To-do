import "./Button.css"

const Button=(props)=>{

    const{
        buttonName="",
        type="button",
        className="",
        handleClick=()=>{},
        isdisabled=false,
        name=""
    }=props

    return <button type={type} className={`button ${className}`} onClick={handleClick} name={name} disabled={isdisabled}>{buttonName}</button>
}

export default Button