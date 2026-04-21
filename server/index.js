let express = require('express')
const cors = require('cors')
const { GoogleGenAI } = require("@google/genai");
const App = express()

require('dotenv').config()
App.use(cors())
App.use(express.json()) 


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});



App.post('/ask', async (req, res) => {
   try {
       const {question} = req.body
        
       const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: question,
       })

       const finalData = response.text;

       res.send({
           _status: "success",
           _message: "content found",
           finalData,
       })
   } catch (error) {
       res.status(500).send({
           _status: "error",
           _message: "Failed to generate content",
           _data: error.message
       })
   }
})



App.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`)
})