import os
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain.agents.structured_output import ToolStrategy
from langchain_google_genai import ChatGoogleGenerativeAI
from app.agent.prompt import prompt as system_prompt
from app.agent.tools import AnalysisResult, get_football_data

load_dotenv()

_agent = None


def _build_agent():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError(
            "GEMINI_API_KEY is not set. Add it to backend/.env"
        )
    llm = ChatGoogleGenerativeAI(
        model="gemini-3.8-flash",
        google_api_key=api_key
    )
    return create_agent(
        model=llm,
        tools=[get_football_data],
        system_prompt=system_prompt,
        response_format=ToolStrategy(AnalysisResult),
    )


def get_agent():
    global _agent
    if _agent is None:
        _agent = _build_agent()
    return _agent


def analyze_players(players: list[str]) -> AnalysisResult:
    agent = get_agent()
    player_list = ", ".join(players)

    response = agent.invoke({"messages": [{"role": "user", "content": player_list}]})

    structured = response.get("structured_response")
    if structured is None:
        raise RuntimeError(
            "The model did not return a structured response. This can happen "
            "with some free-tier models."
        )
    return structured