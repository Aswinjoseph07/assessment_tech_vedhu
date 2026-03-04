import {useEffect,useState} from "react"

function Timer({submitQuiz}){

const [time,setTime]=useState(1800)

useEffect(()=>{

const timer=setInterval(()=>{

setTime(prev=>{

if(prev<=1){
clearInterval(timer)
submitQuiz()
}
return prev-1

})

},1000)

return ()=>clearInterval(timer)

},[])

const minutes=Math.floor(time/60)
const seconds=time%60

return(
<h3 className="timer">
Time Left: {minutes}:{seconds<10?"0":""}{seconds}
</h3>
)

}

export default Timer