import { useState } from "react"
import TopicSelection from "./components/TopicSelection"
import Quiz from "./components/Quiz"
import Result from "./components/Result"
import "./App.css"

function App(){

const [topic,setTopic]=useState(null)
const [score,setScore]=useState(null)

if(score!==null){
return <Result score={score}/>
}

if(topic){
return <Quiz topic={topic} setScore={setScore}/>
}

return <TopicSelection setTopic={setTopic}/>

}

export default App