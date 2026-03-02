import image from "../assets/avatar-jessica.jpeg";

function Avatar({ src, alt}) {
    return(
        <img src={image} alt="image" className="img"/>
        
    )
}

export default Avatar;