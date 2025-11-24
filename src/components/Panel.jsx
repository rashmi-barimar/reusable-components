import classnames from 'classnames'
const Panel = ({children, className, ...rest}) => {
    const finalClassNames = classnames("border w-full p-3 bg-white shadow rounded",className)
    return (
        <div {...rest} className={finalClassNames}>
            {children}
        </div>
    )
}

export default Panel