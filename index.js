const express = require('express')
const app = express()
const port = 5000 
const cors = require('cors') 

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/test-api', (req, res) => {
  res.send('Hello World!')
})
app.get('/health', (req, res) => {
  res.send('I am healthy!')
})
app.get('/data', (req, res) => {
  res.json({ message: 'This is some data from the server.',data: [1,2,3,4,5] })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})