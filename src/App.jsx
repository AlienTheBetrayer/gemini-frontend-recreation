import { useState } from 'react'
import './App.css'
import Root from './components/core/Root'
import Main from './components/core/Main'
import Header from './components/core/Header'
import Sidebar from './components/core/Sidebar'


function App() {
  return (
    <Root>
      <Sidebar/>
      
      <Main>
        <Header/>
      </Main>
    </Root>
  )
}

export default App
