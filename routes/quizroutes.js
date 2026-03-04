const express = require("express")
const router = express.Router()

const questions = require("../data/questions")

router.get("/questions/:topic",(req,res)=>{

const topic = req.params.topic

res.json(questions[topic])

})

router.post("/submit",(req,res)=>{

const {answers,topic} = req.body

const quiz = questions[topic]

let score = 0

quiz.forEach(q=>{

if(answers[q.id] === q.answer){
score++
}

})

res.json({score})

})

module.exports = router