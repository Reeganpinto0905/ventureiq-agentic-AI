from dotenv import load_dotenv
from graph.workflow import graph

load_dotenv()

query = input("Enter your query: ")

result = graph.invoke(
    {
        "user_query": query
    }
)

print("\n========== TASKS ==========")
print(result["tasks"])

print("\n========== MARKET ==========")
print(result["market_analysis"])

print("\n========== COMPETITOR ==========")
print(result["competitor_analysis"])

print("\n========== BUSINESS ==========")
print(result["business_analysis"])