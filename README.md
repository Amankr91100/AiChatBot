🤖 Gemini Chatbot – Full Stack Flow (Frontend ↔ Backend ↔ API)

📌 Overview
This project is a simple AI chatbot built using the **Gemini API**. It follows a full-stack architecture where the **frontend sends user input → backend processes it → Gemini API generates response → backend sends it back → frontend displays it**.

⚙️ How It Works (Step-by-Step Flow)

1. 🖥️ Frontend (Client Side)

* User types a question in the input field.
* On submit, a request is sent to the backend using **Axios / Fetch API**.

```js
axios.post("http://localhost:5000/api/chat", {
  question: userInput
})
```

2. 🌐 Backend (Server Side - Node.js + Express)

* Backend receives the request from frontend.
* Extracts the user input (`question`).
* Sends this input to Gemini API.

```js
app.post("/api/chat", async (req, res) => {
  const { question } = req.body;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: question,
  });

  res.json({ answer: response.text });
});
```

---
3. 🧠 Gemini API (AI Processing)

* Gemini processes the input prompt.
* Generates a smart AI response.
* Sends response back to backend.

---
4. 🔁 Backend → Frontend Response

* Backend receives AI response.
* Sends it back to frontend as JSON.

```json
{
  "answer": "This is AI generated response"
}
```
5. 💬 Frontend Display

* Frontend receives response.
* Updates UI and shows chatbot reply.

```js
setAnswer(res.data.answer);
```
🔄 Complete Data Flow

```
User Input (Frontend)
        ↓
API Request (Axios/Fetch)
        ↓
Backend (Express Server)
        ↓
Gemini API (AI Response)
        ↓
Backend (Response Handling)
        ↓
Frontend (Display Output)
```

<img width="1011" height="391" alt="Screenshot 2026-04-22 024706" src="https://github.com/user-attachments/assets/05704540-070b-45b1-9445-d8ee584477d9" />


🔑 Key Concepts Used

* **Frontend:** React / HTML / CSS / JavaScript
* **Backend:** Node.js + Express
* **API Communication:** Axios / Fetch
* **AI Integration:** Gemini API
* **Data Format:** JSON

⚠️ Important Notes

* Use `app.use(express.json())` to parse request body.
* Enable **CORS** so frontend can talk to backend:

```js
app.use(cors());
```
Keep your **API key secure** (use `.env` file).

🚀 Conclusion

This chatbot demonstrates how frontend and backend work together to integrate an AI model. The frontend handles user interaction, while the backend securely communicates with the Gemini API and returns responses.

📌 Future Improvements

* Add chat history
* Improve UI/UX
* Add streaming responses
* Deploy frontend & backend


