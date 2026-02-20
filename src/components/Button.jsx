function Button({key, name}) {
    return (
        <button key={key} className="butt">
            {name}
        </button>
    )
}

export default Button;