def business_agent(state):

    idea = state["user_query"].lower()

    score = 0

    if "ai" in idea:
        score += 2

    if "platform" in idea:
        score += 2

    if "subscription" in idea:
        score += 1

    if "health" in idea:
        score += 2

    if "education" in idea:
        score += 2

    if "fintech" in idea:
        score += 2

    if score >= 7:
        verdict = "Excellent Business Potential"

    elif score >= 5:
        verdict = "Good Business Potential"

    elif score >= 3:
        verdict = "Average Business Potential"

    else:
        verdict = "Needs Improvement"

    return {
        "business_analysis": f"""
Business Score : {score}/10

Verdict : {verdict}

The startup was evaluated using rule-based business validation.

Consider validating:

• Revenue Model

• Target Customers

• Pricing

• Scalability

• Market Demand
"""
    }
    