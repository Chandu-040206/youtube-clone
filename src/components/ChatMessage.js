import { PROFILE_LOGO } from "../utils/constants"

const ChatMessage = ({ name, message }) => {
    return (
        <div className="flex mt-4 items-center">
            <img
                src={PROFILE_LOGO}
                alt="user"
                className="w-8 h-8 rounded-full"
            />
            <span className="font-bold pl-1 pr-3">{name}</span>
            <span>{message}</span>
        </div>
    )
}

export default ChatMessage;
