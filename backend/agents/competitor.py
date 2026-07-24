from tools.search_tool import search_web


def competitor_agent(state):

    query = f"""
{state["user_query"]}

Top competitors
Pricing
Features
"""

    result = search_web(query)

    return {
        "competitor_analysis": result
    }