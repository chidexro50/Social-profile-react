
function Bio({name, location, hobbies}) {
    return (
        <div className="flex flex-col items-center gap-[30px]">
            <div className="flex flex-col items-center gap-[5px]">
                <h2>{name}</h2>

                <p>{location}</p>
            </div>

            <h4>{hobbies}</h4>
        </div>
    )
}

export default Bio;