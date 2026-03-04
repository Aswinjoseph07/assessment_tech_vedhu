function TopicSelection({setTopic}){

return(

<div className="container">

<h1>Programming Quiz</h1>

<div className="topics">

<button onClick={()=>setTopic("java")}>Java Quiz</button>
<button onClick={()=>setTopic("python")}>Python Quiz</button>
<button onClick={()=>setTopic("javascript")}>JavaScript Quiz</button>

</div>

</div>

)

}

export default TopicSelection