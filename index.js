import express from 'express'
import dotev from "dotenv"
import learnRouter from "./routes/learn.js"
import path from 'path'
const app = express()
const port = 3000
dotev.config()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))




app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/learn', learnRouter)

app.get('/about', function(req, res) {
  res.render('home');
});

app.set('view engine', 'ejs');

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
