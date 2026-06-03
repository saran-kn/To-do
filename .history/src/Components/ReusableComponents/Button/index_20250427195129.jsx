

const Button=(props)=>{

    const{
        buttonName="",
        type="button",
        clasName="",
        handleClick=()=>{},
        disable=false
    }=props

    return <button>{buttonName}</button>
}

export default Button