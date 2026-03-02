function Button({key, name}) {
    return (
        <button key={key} className="w-full bg-[#333333] text-white py-3 rounded-lg font-medium transition-all duration-300 hover:bg-[#c4f82a] hover:text-black hover:scale-105 active:scale-95"
>
            {name}
        </button>
    )
}

export default Button;