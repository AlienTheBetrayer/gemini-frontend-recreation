import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";

import Button from "../elements/Button";
import Input from "../elements/Input";

import collapse from '../../assets/collapse.svg'
import gear from '../../assets/gear.svg'
import search from '../../assets/search.svg'
import pencil from '../../assets/pencil.svg'
import diamond from '../../assets/diamond.svg'
import logo from '../../assets/logo.svg'

const Sidebar = ({ children }) => {
    const [isLarge, setLarge] = useState(false);
    const [isCollapsed, setCollapsed] = useState(() => {
        const saved = localStorage.getItem("isCollapsed");
        return saved === 'true';
    });
    const [isMenuCollapsed, setMenuCollapsed] = useState(true);


    useEffect(() => {
        const query = window.matchMedia('(min-width: 1024px)');
        const handleResize = () => setLarge(query.matches);
        handleResize();
        query.addEventListener('change', handleResize);
        
        return () => query.removeEventListener('change', handleResize);

    }, []);

    const handleCollapsed = () => {
        localStorage.setItem("isCollapsed", !isCollapsed);
        setCollapsed(!isCollapsed);
    }

    return (
        <motion.nav className='relative h-full flex flex-col justify-between z-50'>
            { /* large screens */ } 

            <motion.div className={`hidden lg:flex p-5 bg-sidebar h-full justify-between`}
                initial={ false }
                animate={{ width: isCollapsed ? '4.5rem' : '17rem' }}
                transition={{ duration: 0.5, ease: 'circOut' }}> 

                <div className='flex flex-col justify-between w-full h-full'>
                    {/* sidebar header buttons  */}
                    <div className='flex w-full justify-between items-start'>
                        <Button className='' onClick={handleCollapsed}>
                            <img src={collapse} className='grayscale invert-75 min-w-8 h-8' />
                        </Button>

                        { !isCollapsed && ( 
                            <Button className=''>
                                <img src={search} className='grayscale invert-75 min-w-8 h-8' />
                            </Button> 
                        )}
                    </div>
                        

                    {/* main menu buttons */}
                    <div className='flex flex-col grow mt-10 gap-3'>
                        <Button className='flex p-2 w-full justify-start'>
                            <img src={pencil} className='grayscale invert-50 min-w-4 h-4'/>
                            { !isCollapsed && (
                                <span className='ml-4 text-darker text-sm truncate'>New chat</span>
                            )}
                        </Button>

                        { !isCollapsed && (
                            <Button className='flex p-2 w-full justify-start'>
                                <img src={diamond} className='grayscale invert-75 min-w-4 h-4'/>
                                <span className='ml-4 text-gray text-sm truncate'>Explore Gems</span>
                            </Button>
                        )}
                    </div>

                    {/* settings at the bottom  */}
                    <Button className='flex p-2 items-end w-full justify-start'>
                        <img src={gear} className='grayscale invert-75 min-w-4.5 h-4.5'/>
                        { !isCollapsed && (
                            <span className='ml-4 text-gray text-sm truncate'>Settings & help</span>
                        )}
                    </Button>   
                </div>
            </motion.div>

            {/* small / medium screens  */}
                    

            <motion.div  className={`absolute left-0 top-0 flex lg:hidden ${isMenuCollapsed ? 'h-19' : 'h-full'} w-16 bg-main rounded-br-3xl z-50`}
                initial={{ y: -100 }}
                animate={{ y: 0, width: isMenuCollapsed ? '4rem' : '80vw' }}
                transition={{ duration: 0.7, ease: 'circOut' }}>
                <div className={`flex lg:hidden w-full h-full p-5 justify-between bg-main`}>
                    <div className='flex flex-col w-full'>
                        {isMenuCollapsed ? (
                            <Button className='' onClick={() => setMenuCollapsed(!isMenuCollapsed)}>
                                <img src={collapse} className='grayscale invert-75 min-w-8 h-8' />
                            </Button>
                        ) : (
                            <div className='flex flex-col w-full h-full justify-between gap-4'>
                                <div className='flex w-full items-center p-2 bg-sidebar rounded-full'>
                                    <img src={search} className='grayscale invert-75 min-w-8 h-8'/>
                                    <Input className='bg-transparent w-full'>
                                        Search for chats
                                    </Input>
                                </div>

                                <div className='flex flex-col gap-4 grow'>
                                    <Button className='flex p-4 w-full justify-start'>
                                        <img src={pencil} className='grayscale invert-75 min-w-4 h-4'/>
                                        <span className='ml-4 text-gray text-base truncate'>New chat</span>
                                    </Button>

                                    <Button className='flex p-4 w-full justify-start'>
                                        <img src={diamond} className='grayscale invert-75 min-w-4 h-4'/>
                                        <span className='ml-4 text-gray text-base truncate'>Explore Gems</span>
                                    </Button>

                                </div>

                                <div className='flex flex-col gap-2'>
                                    <Button className='bg-sidebar px-6 py-2 rounded-xl flex md:hidden'>
                                        <img src={logo} className='w-5 h-5'/>
                                        <span className='ml-2 text-light text-sm'>Upgrade</span>   
                                    </Button>

                                    <Button className='flex p-4 w-full justify-start'>
                                        <img src={gear} className='grayscale invert-[85%] min-w-4.5 h-4.5'/>
                                        <span className='ml-4 text-lighter text-base truncate'>Settings & help</span>
                                    </Button>  
                                </div>
                            </div>

 
                        )}
                    </div>
                </div>
            </motion.div>

            
            {/* black background shadow that appears when the menu is opened */}
            <AnimatePresence initial={false}>
                { (!isMenuCollapsed && !isLarge) && (
                        <motion.div className='absolute z-40 w-screen bg-black opacity-0 h-screen'
                        onClick={() => setMenuCollapsed(!isMenuCollapsed)}
                        animate={{ opacity: 0.2 }}
                        exit={{ opacity: 0 }}
                        key="black-background">
                        
                        </motion.div>
                ) }
            </AnimatePresence>
        </motion.nav>
    )
}

export default Sidebar;