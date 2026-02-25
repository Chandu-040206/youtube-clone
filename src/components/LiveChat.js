import { useEffect, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../utils/chatSlice';
import { generateRandomText, randomNameGenerator } from '../utils/helper';

const LiveChat = () => {

    const dispatch = useDispatch();

    const chatMessages = useSelector(store=>store.chat.messages)

    const [liveMessages,setLiveMessages] = useState("");

    useEffect(()=>{
        const i = setInterval(()=>{
            dispatch(addMessage({
                name:randomNameGenerator(),
                message:generateRandomText(10)+"🔥"
            }))
        },2000)
        return ()=>clearTimeout(i)
    },[]);

    return (
    <div className="w-4/12 ml-4">
      {/* Chat Container */}
      <div className="h-[500px] bg-white border border-gray-300 rounded-xl shadow-sm flex flex-col">
        
        {/* Messages */}
        <div className="flex flex-col-reverse overflow-y-auto scrollbar-hide p-3 gap-2 flex-1 bg-slate-50 rounded-t-xl">
          {chatMessages.map((c, i) => (
            <ChatMessage key={i} name={c.name} message={c.message} />
          ))}
        </div>

        {/* Input Box */}
        <form className="border-t border-gray-200 p-2 flex gap-2 bg-white rounded-b-xl"
        onSubmit={(e)=>{
            e.preventDefault()
            dispatch(addMessage({
                name:"Chandu",
                message:liveMessages+"🔥"
            }))
            setLiveMessages("")
        }}>
          <input
            type="text"
            placeholder="Say something..."
            value={liveMessages}
            onChange={(e)=>{
                setLiveMessages(e.target.value)
            }}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default LiveChat;