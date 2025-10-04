import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    const { exerciseName } = await request.json();

    if (!exerciseName) {
        return Response.json(
            { message: "Exercise name is required" },
            { status: 400 }
        );
    }

    const prompt = `
    Your are a fitness coach
    You are given an exercise, provide clear instructions on how to perform the exercise. Include if any equipment is required.
    Explain the exercise in details and for a beginner.
    
    The exercise name is "${exerciseName}".
    
    Keep it short and concise. Use markdown formatting.
    
    Use the following format:
    
    ## Equipment Required
    
    ## Instructions
    
    ### Tips
    
    ### Variations
    
    ### Safety
    
    keep spacing between the headings and the content.
    
    Always use headings and subheadings.`;

    console.log("Prompt:", prompt);

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
        });

        console.log("AI Response:", response);
        return Response.json({ message: response.choices[0].message.content });

    } catch (error) {
        console.error("Error fetching AI guidance:", error);
        return Response.json(
            { message: "Failed to fetch AI guidance" },
            { status: 500 }
        );
    }
}


// // GET
// export async function GET(request: Request) {

// }