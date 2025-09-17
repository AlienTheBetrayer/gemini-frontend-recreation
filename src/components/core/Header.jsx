import Button from "../elements/Button";
import { motion } from "motion/react";

import { randomHSL, randomLetter } from '../utils/general'

import arrowdown from '../../assets/arrowdown.svg'
import logo from '../../assets/logo.svg'


const Header = ({ children }) => {
    return (
        <motion.nav className='w-full min-h-20 px-4 pb-2.5 pt-3.5 flex justify-between bg-main '
            key='motionheader'
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ ease: 'circOut', duration: 0.7 }}>
            <div className='flex gap-2'>
                <div className='flex flex-col ml-12 lg:ml-0'>
                    <span className='text-light text-xl'>Gemini</span>
                    <Button className='px-3 py-0.5 bg-sidebar mt-auto'>
                        <span className='text-gray text-sm font-semibold truncate'>2.5 Flash</span>
                        <img src={arrowdown} alt='down' className='w-2.5 h-2.5 ml-1.5 invert-75 grayscale' />
                    </Button>
                </div>
            </div>


            <div className='flex gap-2'>
                <Button className='bg-sidebar px-6 py-2 rounded-xl hidden sm:flex'>
                    <img src={logo} className='w-5 h-5' />
                    <span className='ml-2 text-light text-sm'>Upgrade</span>
                </Button>

                <motion.div className='my-auto'
                    key='randomprofile'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.1 }}>
                    <Button style={{ backgroundColor: randomHSL() }} className='p-2 items-center'>
                        <span className='text-light text-xl w-5 h-5 inline-flex items-center justify-center'>{randomLetter()}</span>
                    </Button>
                </motion.div>
            </div>
        </motion.nav>
    )
}

export default Header;