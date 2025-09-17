const Input = ({ children, className, ...rest }) => {
    return (
        <input type='text' placeholder={ children } className={`bg-main text-lighter border-0 focus:outline-0 w-fit h-fit ${className}`} {...rest}/>
    )
}

export default Input;