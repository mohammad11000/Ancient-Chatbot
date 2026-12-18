<div align="center">

# 🔭 Ancient Chatbot — The Celestial Oracle
### دایرةالمعارف کهن

A steampunk-themed Persian (RTL) AI web app: chat with an oracle that can search the web, or upload a document and ask questions about it (RAG).

یک اپلیکیشن وب فارسی با تم استیم‌پانک: چت هوشمند با جستجوی وب، و پرسش و پاسخ از روی فایل‌های خودتان.

![Home](screenshots/home.png)

</div>

---

## ✨ Features

- **Oracle Chat** — free conversation with an LLM that uses live web search for current or factual questions, and replies in short, source-based answers.
- **Document Oracle (RAG)** — upload a PDF, TXT, MD or DOCX file (up to 10 MB) and ask questions about its content. Quick buttons: summary, key points, main topics.
- **Conversation memory** — chats are saved per conversation and long chats are automatically summarized.
- **Persian-first UI** — right-to-left layout, wooden/brass/parchment design.
- **About page** — a page about the creator.

## 🖼️ Screenshots

| Oracle Chat | Document Oracle (RAG) |
|---|---|
| ![Chat](screenshots/chat.png) | ![RAG](screenshots/rag.png) |

| About the creator |
|---|
| ![About](screenshots/about.png) |

## 🧰 Tech Stack

| Part | Tools |
|---|---|
| Backend | Django, Django REST Framework |
| LLM | Groq (`openai/gpt-oss-20b`) via LangChain |
| Agent | LangChain `create_agent`, LangGraph, summarization middleware |
| Web search | Tavily |
| RAG | HuggingFace embeddings, ChromaDB, PyPDF |
| Chat memory | PostgreSQL (LangGraph checkpointer) |
| Frontend | HTML, CSS, vanilla JavaScript |

## 🚀 Getting Started

### 1. Clone

```bash
git clone https://github.com/mohammad11000/Ancient-Chatbot.git
cd Ancient-Chatbot
```

### 2. Create a virtual environment

```bash
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Set up environment variables

Copy `.env.example` to **`Chat_Bot/.env`** and fill in your own keys:

```bash
# Windows
copy .env.example Chat_Bot\.env
# macOS / Linux
cp .env.example Chat_Bot/.env
```

| Variable | Where to get it |
|---|---|
| `Groq_Api_key` | [console.groq.com](https://console.groq.com) |
| `TAVILY_API_KEY` | [tavily.com](https://tavily.com) |
| `HF_TOKEN` | [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) |
| `DATABASE_URL` | A PostgreSQL connection string, used for chat memory |
| `DJANGO_SECRET_KEY` | Any long random string |

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### 5. Run

```bash
python manage.py migrate
python manage.py runserver
```

Open <http://127.0.0.1:8000>.

## 📁 Project Structure

```
Ancient-Chatbot/
├── Chat_Bot/            # Django app (views, models, API, services)
│   └── services/
│       ├── llm.py       # chat agent (Groq + Tavily + memory)
│       └── rag.py       # document loading, chunking, embeddings, Chroma
├── mysit/               # Django project settings and URLs
├── templates/chat/      # HTML pages
├── statics/             # CSS and JavaScript
├── screenshots/         # README images
├── manage.py
└── requirements.txt
```

## 👤 Author

**Mohammadreza Adib**

- Telegram: [@Mohammad110am](https://t.me/Mohammad110am)
- Email: m34210714@gmail.com
- GitHub: [mohammad11000](https://github.com/mohammad11000)

---

<div dir="rtl" align="right">

## 🇮🇷 معرفی به فارسی

**دایرةالمعارف کهن** یک وب‌اپلیکیشن فارسی با ظاهر استیم‌پانک است که دو بخش دارد:

- **چت معمولی:** گفتگو با یک مدل زبانی که برای پرسش‌های به‌روز، در وب جستجو می‌کند و کوتاه و مبتنی بر منبع جواب می‌دهد.
- **پرسش از فایل (RAG):** فایل PDF، TXT، MD یا DOCX (حداکثر ۱۰ مگابایت) را بارگذاری کنید و از محتوای آن بپرسید.

### اجرا

۱. پروژه را کلون کنید و محیط مجازی بسازید (`python -m venv venv`).
۲. پکیج‌ها را نصب کنید: `pip install -r requirements.txt`
۳. فایل `.env.example` را به `Chat_Bot/.env` کپی کنید و کلیدهای خودتان را بنویسید.
۴. دستورهای `python manage.py migrate` و `python manage.py runserver` را اجرا کنید.

</div>
