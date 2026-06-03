

const Button=(props)=>{

    const{
        buttonName="",
        type="button",
        clasName="",
        handleClick=()=>{},
        disable=false
    }=props

    return <button type={type} className={``}>{buttonName}</button>
}

export default Button