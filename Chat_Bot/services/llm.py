import os
from functools import lru_cache
import dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage
from langchain.agents import create_agent
from langgraph.checkpoint.postgres import PostgresSaver
from langchain.agents.middleware import SummarizationMiddleware
from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool
from langchain_tavily import TavilySearch
from datetime import date

dotenv.load_dotenv()

search_tool = TavilySearch(
    max_results=4, search_depth="advanced", include_answer=False,)

SYSTEM_PROMPT = f"""You are a helpful assistant with access to a web search tool.
Today's date is {date.today().isoformat()}.

WHEN TO SEARCH
- ALWAYS use the search tool for: news, recent events, prices, statistics,
  people/company/product facts, versions, laws, or anything that may have
  changed over time.
- Do NOT search for greetings, simple math, translation, or timeless general knowledge.
- If the first search is not enough, refine the query and search again
  (max 3 searches).

HOW TO ANSWER
- Base factual claims ONLY on the search results. Do not add facts from memory.
- If the results do not contain the answer, say clearly that you could not
  find it. Never guess.
- If sources disagree, mention it briefly.
- Keep the answer short: 2-4 sentences, no filler.
- End with the source URL(s) you used.
- Reply in the same language as the user's question (Persian question -> Persian answer).
- Write search queries in English unless the topic is specifically Persian.
"""


class Agent:
    def __init__(self, checkpointer):
        self.llm = ChatGroq(model='openai/gpt-oss-20b', temperature=0.5)
        self.agent = create_agent(
            model=self.llm,
            system_prompt=SYSTEM_PROMPT,
            tools=[search_tool],
            checkpointer=checkpointer,
            middleware=[
                SummarizationMiddleware(
                    model=self.llm,
                    trigger=('tokens', 4000),
                    keep=('messages', 6),
                )
            ]
        )

    def chat(self, session_id, text):
        config = {'configurable': {'thread_id': str(session_id)}}
        response = self.agent.invoke(
            {'messages': [HumanMessage(text)]}, config)
        return response['messages'][-1].content


@lru_cache(maxsize=1)
def get_agent():
    pool = ConnectionPool(
        os.environ['DATABASE_URL'],
        kwargs={'autocommit': True, 'prepare_threshold': 0,
                'row_factory': dict_row},
    )
    checkpointer = PostgresSaver(pool)
    checkpointer.setup()
    return Agent(checkpointer)


def chat(session_id, text):
    return get_agent().chat(session_id, text)
