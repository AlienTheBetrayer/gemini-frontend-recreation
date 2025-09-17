import { useState, useEffect, useRef } from 'react';
import logo from '../../assets/logo.svg'
import { randomNumber } from '../utils/general'

import { AnimatePresence, motion, useAnimation } from 'motion/react';


const Response = ({ children, className, onLoad, ...rest }) => {
    const [hasLoaded, setLoaded] = useState(false);
    const loadedRef = useRef(false);

    useEffect(() => {
        if(loadedRef.current)
            return;
        loadedRef.current = true;


        const t = setTimeout(() => {
            setLoaded(true);
        }, 1500);
    }, []);

    useEffect(() => {
        onLoad();
    }, [hasLoaded]);
    

    return (
        <div className={`flex flex-col items-start tracking-wide md:flex-row w-full p-4 text-light text-left ${className}`} {...rest}>
            <motion.div key='loadingresponse' 
            initial={{ x: -200, opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'circOut' }}>
                <motion.img key='loadingimage' src={logo} className='min-w-8 h-8 mr-3'
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, ease: 'linear'}}/>
            </motion.div>
            
            <AnimatePresence mode='wait'>
                { hasLoaded ? (
                    <motion.p key='loadedmsg' 
                    initial={{ opacity: 0}}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non repellat nisi accusamus illum quisquam quis incidunt possimus magni doloribus at quidem labore mollitia eius, maxime, alias molestiae dignissimos exercitationem. Ipsa?
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non repellat nisi accusamus illum quisquam quis incidunt possimus magni doloribus at quidem labore mollitia eius, maxime, alias molestiae dignissimos exercitationem. Ipsa?
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non repellat nisi accusamus illum quisquam quis incidunt possimus magni doloribus at quidem labore mollitia eius, maxime, alias molestiae dignissimos exercitationem. Ipsa?
                    </motion.p>
                ) : (
                    <motion.p key='loadingmsg'
                    initial={{ opacity: 1}}
                    exit={{ opacity: 0 }}>
                        Loading the message...
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
    )
}

export default Response;