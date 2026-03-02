
function Bio({name, location, hobbies}) {
    return (
        
            <div className="flex flex-col items-center gap-[5px]">
                 {/* Name */}
                <h1 className="text-white text-2xl font-semibold">
                    {name}
                </h1>

      {/* Location */}
                <p className="text-[#c4f82a] text-sm mt-2">
                    {location}
                </p>

      {/* Bio */}
                <p className="text-gray-400 text-sm mt-4 mb-6">
                    {hobbies}
                </p>
        </div>
    )
}

export default Bio;