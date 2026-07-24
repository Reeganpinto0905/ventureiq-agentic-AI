from langgraph.graph import StateGraph
from langgraph.graph import START, END

from graph.state import VentureState

from agents.supervisor import supervisor_agent
from agents.market import market_agent
from agents.competitor import competitor_agent
from agents.business import business_agent

builder = StateGraph(VentureState)

builder.add_node("supervisor", supervisor_agent)
builder.add_node("market", market_agent)
builder.add_node("competitor", competitor_agent)
builder.add_node("business", business_agent)

builder.add_edge(START, "supervisor")

builder.add_edge("supervisor", "market")
builder.add_edge("market", "competitor")
builder.add_edge("competitor", "business")
builder.add_edge("business", END)

graph = builder.compile()
