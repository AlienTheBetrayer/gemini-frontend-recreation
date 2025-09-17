const Button = ({ children, className, ...rest }) => {
    return (
        <button className={`w-fit h-fit flex items-center justify-center rounded-full cursor-pointer hover:bg-hover active:bg-active transition-all ${className}`} {...rest}>
            { children }
        </button>
    )
}

export default Button;