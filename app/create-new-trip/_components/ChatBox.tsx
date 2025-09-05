"use client"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import axios from 'axios'
import { Component, Loader, Send } from 'lucide-react'
import { Messages } from 'openai/resources/chat/completions.mjs'
import React ,{useEffect, useState} from 'react'
import EmptyBoxState from './EmptyBoxState'
import GroupsizeUi from './GroupsizeUi'
import BudgetUi from './BudgetUi'
import FinalUi from './FinalUi'
type Message={
  role:string,
  content:string,
  ui?: string,
}
function ChatBox() {
  const [messages,setMessages]=useState<Message[]>([]);
  const [userInput,setUserInput]=useState<string>('');
  const [loading,setLoading]=useState(false);
  const [isFinal,setIsFinal]=useState(false);
    const onSend= async() => {
      if(!userInput?.trim()) return;
      const newMsg:Message={
        role:'user',
        content:userInput
      };
      console.log(userInput); 
      setLoading(true);
      setUserInput('');
      setMessages((prev:Message[]) => [...prev,newMsg]);
      try {
        const result=await axios.post('/api/arcjet/aimodel',{
          messages:[...messages,newMsg],
          isFinal:isFinal
        });
        // Check for valid response

        if(result?.data?.resp) {
          !isFinal && setMessages((prev:Message[]) => [...prev,{
            role:'assistant',
            content: result.data.resp,
            ui:result?.data?.ui
          }]);
          console.log(result.data);
        } else {
          setMessages((prev:Message[]) => [...prev,{
            role:'assistant',
            content: 'Sorry, I could not understand the response. Please try again.'
          }]);
        }
        console.log(result.data);
      } catch (error) {
        setMessages((prev:Message[]) => [...prev,{
          role:'assistant',
          content: 'An error occurred while contacting the AI. Please try again.'
        }]);
        console.error(error);
      }
      setLoading(false);
    }
    const RenderGenerativeUi=(ui:string)=>{
      if(ui=='budget')
      {
        //Budget ui component
        return <BudgetUi onSelectedOption={(v:string) => {setUserInput(v);onSend()}} />
      } else if(ui=='groupSize')
      {
        // Group size UI Component
        return <GroupsizeUi onSelectedOption={(v:string) => {setUserInput(v);onSend()}} />
      }
      // }else if(ui=='final')
      // {
      //   return <FinalUi viewTrip={() => console.log()} />
      // }
      return null
    }


    useEffect(() =>{
      const lastMsg=messages[messages.length-1];
      if(lastMsg?.ui=='final')
      {
        setIsFinal(true);
        setUserInput('ok, great!');
        onSend();
      }
    },[ messages])  
  return (
    <div className='h-[85vh] flex flex-col'>
    {messages?.length==0 &&
      <EmptyBoxState 
      onselectOption={(v:string) => { setUserInput(v); onSend()}}/>
    }
        {/*Display Message */}
        <section className='flex-1 overflow-y-auto p-4'>
          {messages.map((msg:Message,index) => (
          msg.role=='user' ? 
          <div className='flex justify-end mt-2' key={index}>
          <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
              {msg.content}
          </div>
        </div>:
        <div className='flex justify-start mt-2' key={index}>
          <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
              {msg.content}
            { RenderGenerativeUi(msg.ui ?? '')}
          </div>
      </div>
        ))}
        {loading && <div className='flex justify-start mt-2'>
          <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
            <Loader className='animate-spin' />
          </div>
      </div>}
    </section>
        {/*User Input*/}
        <section>
            <div className='w-full border rounded-2xl p-4 relative'>
          <Textarea placeholder='Start typing here' className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none' 
          onChange={(event) => setUserInput(event.target.value)}
          value={userInput}
          />
          <Button size={'icon'} className='absolute bottom-6 right-6' onClick={() => onSend()}>
            <Send className='h-4 w-4 '/>
          </Button>
        </div>
        </section>
    </div>
  )
}
export default ChatBox









// "use client"
// import { Button } from '@/components/ui/button'
// import { Textarea } from '@/components/ui/textarea'
// import axios from 'axios'
// import { Loader, Send } from 'lucide-react'
// import React, { useState } from 'react'
// import EmptyBoxState from './EmptyBoxState'
// import GroupsizeUi from './GroupsizeUi'

// type Message = {
//   role: string,
//   content: string,
//   ui?: string,
// }

// function ChatBox() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [userInput, setUserInput] = useState<string>('');
//   const [loading, setLoading] = useState(false);

//   // ✅ function ko component ke andar but onSend ke bahar rakha
//   const RenderGenerativeUi = (ui?: string) => {
//     if (ui === 'budget') {
//       // Budget UI component (baad me add kar sakti ho)
//       return null
//     } else if (ui === 'groupsize') {
//       return <GroupsizeUi />
//     }
//     return null
//   }

//   const onSend = async () => {
//     if (!userInput?.trim()) return;

//     const newMsg: Message = {
//       role: 'user',
//       content: userInput
//     };

//     console.log(userInput);
//     setLoading(true);
//     setUserInput('');
//     setMessages((prev: Message[]) => [...prev, newMsg]);

//     try {
//       const result = await axios.post('/api/arcjet/aimodel', {
//         messages: [...messages, newMsg]
//       });

//       if (result?.data?.resp) {
//         setMessages((prev: Message[]) => [...prev, {
//           role: 'assistant',
//           content: result.data.resp,
//           ui: result?.data?.ui
//         }]);
//       } else {
//         setMessages((prev: Message[]) => [...prev, {
//           role: 'assistant',
//           content: 'Sorry, I could not understand the response. Please try again.'
//         }]);
//       }

//       console.log(result.data);
//     } catch (error) {
//       setMessages((prev: Message[]) => [...prev, {
//         role: 'assistant',
//         content: 'An error occurred while contacting the AI. Please try again.'
//       }]);
//       console.error(error);
//     }

//     setLoading(false);
//   }

//   return (
//     <div className='h-[85vh] flex flex-col'>
//       {messages?.length === 0 &&
//         <EmptyBoxState
//           onselectOption={(v: string) => { setUserInput(v); onSend() }}
//         />
//       }

//       {/* Display Messages */}
//       <section className='flex-1 overflow-y-auto p-4'>
//         {messages.map((msg: Message, index) => (
//           msg.role === 'user' ?
//             <div className='flex justify-end mt-2' key={index}>
//               <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
//                 {msg.content}
//               </div>
//             </div>
//             :
//             <div className='flex justify-start mt-2' key={index}>
//               <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
//                 {msg.content}
//                 {RenderGenerativeUi(msg.ui ?? '')}
//               </div>
//             </div>
//         ))}

//         {loading && <div className='flex justify-start mt-2'>
//           <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
//             <Loader className='animate-spin' />
//           </div>
//         </div>}
//       </section>

//       {/* User Input */}
//       <section>
//         <div className='w-full border rounded-2xl p-4 relative'>
//           <Textarea
//             placeholder='Start typing here'
//             className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none'
//             onChange={(event) => setUserInput(event.target.value)}
//             value={userInput}
//           />
//           <Button size={'icon'} className='absolute bottom-6 right-6' onClick={() => onSend()}>
//             <Send className='h-4 w-4 ' />
//           </Button>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default ChatBox
