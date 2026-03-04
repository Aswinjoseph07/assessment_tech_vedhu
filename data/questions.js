const questions = {

java: [
{ id:1, question:"What does JVM stand for?", options:["Java Virtual Machine","Java Variable Machine","Joint Virtual Machine","None"], answer:"Java Virtual Machine"},
{ id:2, question:"Java is ___ language?", options:["Compiled","Interpreted","Both","None"], answer:"Both"},
{ id:3, question:"Which keyword is used for inheritance?", options:["this","extends","implements","super"], answer:"extends"},
{ id:4, question:"Which package contains Scanner?", options:["java.io","java.util","java.lang","java.net"], answer:"java.util"},
{ id:5, question:"Java was developed by?", options:["Microsoft","Sun Microsystems","Google","IBM"], answer:"Sun Microsystems"},
{ id:6, question:"Which method starts program?", options:["run()","main()","start()","init()"], answer:"main()"},
{ id:7, question:"Java supports?", options:["OOP","Procedural","Functional","None"], answer:"OOP"},
{ id:8, question:"Default value of int?", options:["0","null","1","undefined"], answer:"0"},
{ id:9, question:"Java file extension?", options:[".java",".class",".js",".py"], answer:".java"},
{ id:10, question:"JDK stands for?", options:["Java Development Kit","Java Deployment Kit","Joint Development Kit","None"], answer:"Java Development Kit"}
],

python: [
{ id:1, question:"Python created by?", options:["Guido van Rossum","James Gosling","Dennis Ritchie","Bjarne Stroustrup"], answer:"Guido van Rossum"},
{ id:2, question:"Python is ___ typed?", options:["Strong","Weak","Static","None"], answer:"Strong"},
{ id:3, question:"File extension?", options:[".py",".pt",".java",".js"], answer:".py"},
{ id:4, question:"List is?", options:["Mutable","Immutable","Static","None"], answer:"Mutable"},
{ id:5, question:"Which keyword defines function?", options:["func","define","def","function"], answer:"def"},
{ id:6, question:"Python supports?", options:["OOP","Procedural","Functional","All"], answer:"All"},
{ id:7, question:"Dictionary stores?", options:["Key-value","List","Tuple","None"], answer:"Key-value"},
{ id:8, question:"Indentation used for?", options:["Loops","Blocks","Variables","None"], answer:"Blocks"},
{ id:9, question:"Python interpreter?", options:["CPython","JVM","CLR","None"], answer:"CPython"},
{ id:10, question:"Which symbol for comment?", options:["#","//","--","**"], answer:"#"}
],

javascript: [
{ id:1, question:"JS runs in?", options:["Browser","Server","Both","None"], answer:"Both"},
{ id:2, question:"JS created by?", options:["Brendan Eich","James Gosling","Guido","Dennis"], answer:"Brendan Eich"},
{ id:3, question:"Variable keyword?", options:["var","int","define","let"], answer:"let"},
{ id:4, question:"JS is ___ typed?", options:["Static","Dynamic","Strong","None"], answer:"Dynamic"},
{ id:5, question:"DOM stands for?", options:["Document Object Model","Data Object Model","Digital Object Model","None"], answer:"Document Object Model"},
{ id:6, question:"Arrow function symbol?", options:["=>","->","==>","<>"], answer:"=>"},
{ id:7, question:"Used for async?", options:["Promise","Thread","Loop","None"], answer:"Promise"},
{ id:8, question:"Array method to add element?", options:["push","add","insert","append"], answer:"push"},
{ id:9, question:"JSON stands for?", options:["JavaScript Object Notation","Java Standard Object Notation","None","JS Object Network"], answer:"JavaScript Object Notation"},
{ id:10, question:"Local storage used for?", options:["Store data","Run code","Compile","None"], answer:"Store data"}
]

}

module.exports = questions