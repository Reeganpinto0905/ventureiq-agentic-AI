from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash"
)


def market_agent(state):

    prompt = f"""
User Query:

{state["user_query"]}

Generate market analysis.
"""

    response = llm.invoke(prompt)

    return {
        "market_analysis": response.content
    }