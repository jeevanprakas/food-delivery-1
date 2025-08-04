import { Component, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MemberCard from './TeamMemberCard'
import { team } from './Components/Data/Data'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
     
     <h1> HELLO</h1>
     team.map(member )
     <MemberCard  name="jeevan" role="software"/> 
     <MemberCard   name="krishna" role="Hardware"/> 

      <MemberCard name="raju" role="student"/> 
    </div>
  )
}

export default App






