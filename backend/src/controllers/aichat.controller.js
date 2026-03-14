const axios = require("axios")

exports.chat = async (req, res) => {

    try{

        const { question } = req.body

        const response = await axios.post(
            "https://api.dify.ai/v1/chat-messages",
            {
                inputs: {},
                query: question,
                response_mode: "blocking",
                user: "factory-user"
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.DIFY_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        )

        res.json({
            question: question,
            answer: response.data.answer
        })

    }
    catch(error){

        console.log(error.response?.data || error.message)

        res.status(500).json({
            message: "AI response failed"
        })

    }

}