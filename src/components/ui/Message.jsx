const Message = ({ children, className, ...rest }) => {
    return (
        <div className={`w-fit ml-auto p-4 text-light text-right rounded-tr-sm rounded-3xl bg-sidebar ${className}`} {...rest}>
            { children }
        </div>
    )
}

export default Message;