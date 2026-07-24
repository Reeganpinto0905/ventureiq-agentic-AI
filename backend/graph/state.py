from typing import TypedDict

class VentureState(TypedDict):
    user_query: str

    tasks: list[str]

    market_analysis: str
    competitor_analysis: str
    business_analysis: str

    final_summary: str