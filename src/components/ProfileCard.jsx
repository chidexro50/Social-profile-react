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
        <div className='flex sm:block  md:inline lg:block  flex-col items-center border border-green-700 rounded-[10px] p-[10px] bg-grey-500 w-[20%]'>
            <Avatar 
                src={avatarSrc} 
                alt={avatarDesc} 
            />

            <Bio 
                name={name} 
                location={location} 
                hobbies={hobbies} 
            />

            <div className='button-holder'>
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