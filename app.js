
require("dotenv").config()
const express = require("express")
const app = express()

//body parsing middleware
app.use(express.json())

let todos = [
    {id: 1, task: "Learn Node.js", completed: false},
    {id: 2, task: "Build CRUD API", completed: false}
]

//GET All - Read
app.get('/todos', (req, res) => {
  res.status(200).json(todos)    //send array as JSON
})

//POST New - Create
app.post('/todos', (req, res) => {
   const newTodo = {id: todos.length + 1, ...req.body}  //Auto-ID
   todos.push(newTodo)
   res.status(201).json(newTodo)     //Echo back
})

// const createTodo = (req, res) => {
//    const newTodo = {id: todos.length + 1, ...req.body}
//    todos.push(newTodo)
//    res.status(201).json(todos)
// }
// app.post('/todos', createTodo)


//PATCH Update - partial
app.patch('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id)) //array.find()
  if (!todo) return res.status(404).json({message: 'Todo not found'})
    Object.assign(todo, req.body)  //Merge: e.g {complete: true}
    res.status(200).json(todo)
})

//DELETE - Remove
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const initialLength = todos.length
  todos = todos.filter((t) => t.id !== id)  //Array.filter() - non-destructive
  if (todos.length === initialLength) {
    return res.status(404).json({Error: 'Not Found!'})
    // res.status(201).send();  //Silence Success
  }
   res.status(200).json({
    message: "Todo deleted successfully"
  });
})

// Middleware
app.use((err, req, res, next) => {
    res.status(500).json({err: 'Server error!'})
})


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})