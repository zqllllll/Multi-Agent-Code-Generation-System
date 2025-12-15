# 🚀 AI Coder: Context-Aware Intelligent Orchestrator

**AI Coder** is an automated software development system based on a **Multi-Agent** architecture. It is more than just a code generator; it is an intelligent orchestrator capable of **understanding context**, **planning architecture**, **self-reviewing**, and **continuous iteration**. 

This system is specifically designed for building **robust local Web applications**, featuring a unique "anti-fragile" data strategy and integrating the **MCP (Model Context Protocol)** to acquire external data (e.g., ArXiv papers, web content).

---

## 🌟 Core Features

* **🧠 Tri-Agent Architecture**:
    * **Planner**: Responsible for intent recognition, tool selection, architectural blueprint design, and data strategy formulation.
    * **Coder**: Strictly follows the defined standards to write the code.
    * **Reviewer**: Acts as the QA role, enforces architectural standards, and fixes potential errors.
* **🛡️ "Anti-Fragile" Local Development Mode**:
    * Automatically detects the local environment and enforces the use of a `data.js` + global variable pattern instead of `fetch()`, completely eliminating CORS issues when opening HTML locally.
    * Intelligently generates a startup script (`start_server.py`) for one-click execution.
* **🔌 MCP Tool Integration (Model Context Protocol)**:
    * Built-in support for the MCP protocol, allowing calls to external tools:
        * `search_arxiv`: Searches academic papers and returns structured data.
        * `fetch_web`: Fetches arbitrary webpage content for development materials.
* **💬 Interactive Iteration (Interactive Mode)**:
    * After the project is generated, the system enters an interactive mode. Users can use natural language (e.g., "Change the background to dark mode") to modify the project. The AI automatically scans existing files, locates modification points, and executes the updates.
* **🔍 Automated Review**:
    * Every line of generated code is audited by the Reviewer to ensure ID matching, null value checks, and logical correctness.

---

## 📂 Project Structure

The core source code consists of the following four files:

```text
.
├── main.py           # 🚀 Entry point. Contains the Orchestrator logic and 5 development lifecycle phases.
├── agents.py         # 🤖 Agent definitions. Contains Prompt Engineering for the Planner, Coder, and Reviewer.
├── tools.py          # 🛠️ Tool library. Includes file operations, code execution, and MCP client implementations (ArXiv/Fetch).
├── llm_engine.py     # 🧠 LLM Interface. Encapsulates API communication logic with the Large Language Model (e.g., DeepSeek).
└── workspace/        # 📁 Generated artifacts directory. All AI-created projects are stored here.