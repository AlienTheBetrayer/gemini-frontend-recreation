import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";

import globe from '../../assets/globe.svg'
import canvas from '../../assets/canvas.svg'
import microphone from '../../assets/microphone.svg'
import send from '../../assets/send.svg'

import Input from "../elements/Input";
import Button from "../elements/Button";
import Message from "../ui/Message";
import Response from "../ui/Response";




const Main = ({ children }) => {
    const [inputText, setInputText] = useState('');
    const [messages, setMessages] = useState([]);
    const messageRef = useRef(null);
    const scrollToRef = useRef(null);
    const { scrollYProgress } = useScroll({ container: messageRef });

    const push = (newMessage) => {
        setMessages(prev => [...prev, newMessage]);
    }

    const handleEnter = () => {
        push(inputText);
        push(inputText);
        setInputText('');
    }
    
    const bottomScroll = () => {
        scrollToRef.current.scrollIntoView({ behavior: "smooth" });
    }


    return (
        <section className='relative flex flex-col min-w-0 grow items-center overflow-hidden bg-main'>
            { children }

            { messages.length >= 4 && (
                 <motion.div key='motionscroll' transition={{ duration: 1.3 }} animate={{ opacity: 0.75, width: '100%' }} initial={{ opacity: 0, width: 0 }} className='absolute h-0.5 flex bg-gradient-to-r from-[#948df8] to-[#1883fd] origin-left top-19.5 left-0 right-0' style={{ scaleX: scrollYProgress }}/>
            )}
             
             <div ref={messageRef} className='flex flex-col w-full max-w-210 h-full p-4 overflow-auto scrollbar-thin scrollbar-thumb-scrollbar scrollbar-track-transparent'>
                {/* main messages  */}
                <div className='relative w-full flex h-full'>
                    <div className='flex-col-reverse w-full'>
                        { messages.map((message, i) => 
                            (i % 2 == 0) ? (
                                <Message key={i}>
                                    { message }
                                </Message>
                            ) : (
                                <Response key={i} onLoad={() => bottomScroll()}>
                                    { message }
                                </Response>
                            )
                        )}

                        <div ref={scrollToRef} className='absolute top-auto w-full'></div>
                    </div>
                </div>



     

             </div>
            {/* ask gemini input with buttons  */}
            <motion.div className='flex flex-col grow w-full h-64 max-w-210 px-4'
            key='motioninput'
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            transition={{ ease: 'circOut', duration: 0.7 }}>
                <div className='flex flex-col grow border-active border-1 px-4 pt-4 pb-2 justify-between rounded-3xl w-full [box-shadow:0_-8px_24px_#1b1c1d]'>
                    <Input className='w-full z-40 [box-shadow:0_-24px_28px_#1b1c1d]' value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={(e) => { if(e.key === 'Enter') handleEnter(); }}>
                        Ask Gemini
                    </Input>
                    
                    <div className='flex items-center justify-between'>
                        <div className='flex gap-2'>
                            <Button className='flex'>
                                <span className='text-gray text-4xl w-8 h-8 inline-flex justify-center items-center font-extralight pb-1'>+</span>
                            </Button>

                            <Button className='p-2'>
                                <img src={globe} className='min-w-5 h-5 invert-75 grayscale'/>
                                <span className='text-gray text-sm ml-2 truncate hidden sm:block'>Deep Research</span>
                            </Button>
                            
                            <Button className='p-2'>
                                <img src={canvas} className='min-w-5 h-5 invert-75 grayscale'/>
                                <span className='text-gray text-sm ml-2 truncate hidden sm:block'>Canvas</span>
                            </Button>
                        </div>

                        <AnimatePresence mode='wait'>
                            { (inputText.length > 0) ? (
                                <motion.div key='sendbutton'
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1, scale: 1.15 }}
                                exit={{ y: 5, opacity: 0, scale: 0.7 }}
                                transition={{ duration: 0.15 }}>
                                    <Button className='p-2 bg-sidebar'>
                                        <img src={send} className='min-w-5 h-5 invert grayscale'/>
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.div key='microphonebutton'
                                initial={{ x: -20, opacity: 0, scale: 0.7 }}
                                animate={{ x: 0, opacity: 1, scale: 1.0 }}
                                exit={{ x: 5, opacity: 0 }}
                                transition={{ duration: 0.125 }}>
                                    <Button className='p-2'>
                                        <img src={microphone} className='min-w-5 h-5 invert-75 grayscale'/>
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
                <div className='flex justify-center py-2 '>
                    <span className='text-gray text-sm text-wrap text-center'>Gemini can make mistakes, so double-check it</span>
                </div>
            </motion.div>
        </section>
    )
}

export default Main;