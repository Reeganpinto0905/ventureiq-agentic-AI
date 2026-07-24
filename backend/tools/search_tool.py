from dotenv import load_dotenv
from tavily import TavilyClient
import os

load_dotenv()

client = TavilyClient(
    api_key=os.getenv("TAVILY_API_KEY")
)


def search_web(query: str):

    response = client.search(
        query=query,
        max_results=5
    )

    results = []

    for item in response["results"]:
        results.append(
            f"""
Title: {item['title']}

Content:
{item['content']}

URL:
{item['url']}
"""
        )

    return "\n\n".join(results)