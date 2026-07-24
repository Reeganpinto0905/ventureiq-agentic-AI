from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    temperature=0
)

def supervisor_agent(state):

    query = state["user_query"]

    prompt = f"""
You are the Supervisor Agent.

User Query:
{query}

Available Agents:

1. market
2. competitor
3. business

Choose ONLY the required agents.

Return ONLY a Python list.

Example:
["market","business"]

Do not explain anything.
"""

    response = llm.invoke(prompt)

    try:
        tasks = eval(response.content)
    except:
        tasks = ["market","competitor","business"]

    return {
        "tasks": tasks
    }