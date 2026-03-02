import Avatar from './Avatar';
import Button from './Button';
import Bio from './bio';

import avatarSrc from '../assets/avatar-jessica.jpeg';

const socialLinks = [
    {key: 1, name: "Github"},
    {key: 2, name: "Frontend Mentor"},
    {key: 3, name: "LinkedIn"},
    {key: 4, name: "Twitter"},
    {key: 5, name: "Instagram"}
];

function ProfileCard() {
    const name = "Jessica Randall";
    const location = "New York, USA";
    const hobbies = "Traveling, cooking, and photography";
    const avatarDesc = "This is the profile picture"

    const logger = () => console.log(`Clicked on ${link.name}`)

    return (
        <div className="flex flex-col items-center rounded-xl p-6 bg-gray-800 w-[350px]">
            <Avatar 
                src={avatarSrc} 
                alt={avatarDesc} 
                className="w-28 h-28 rounded-full mb-4"
            />

            <Bio className=''
                name={name} 
                location={location} 
                hobbies={hobbies} 
            />

            <div className="flex flex-col items-center gap-2 mt-4 w-full">
                {socialLinks.map(link => {
                    return (
                        <Button 
                            onclick={logger} 
                            key={link.key} 
                            name={link.name}
                        />
                    )
                })}
            </div>
        </div>
    )
}  

export default ProfileCard;


// .box {
//     background-color: var(--grey-800);
//     width: 50%;
    

//     border-width: 2px;
//     border-style: solid;
//     border-color: red;
//     border-radius: 20px;

//     margin: 40px auto;
//     padding: 20px;

//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     gap: 20px;
// }