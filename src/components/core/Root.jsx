import { createContext, useState } from "react";

export const RootContext = createContext();

const Root = ({ children }) => {
    const [expanded, setExpanded] = useState(true);

    return (
        <RootContext.Provider value={{ expanded, setExpanded }}>
            <main className='relative w-screen h-screen flex overflow-x-hidden'>
                { children }
            </main>
        </RootContext.Provider>
    )
}

export default Root;