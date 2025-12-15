import json
from llm_engine import LLMEngine

class Agent:
    def __init__(self, name, role_prompt, model_name="deepseek-chat"):
        self.name = name
        self.role_prompt = role_prompt
        self.llm = LLMEngine(model_name=model_name)
        self.memory = [] 

    def work(self, content, context="", history_mode=False):
        if history_mode:
            self.memory.append({"role": "user", "content": f"Context:\n{context}\n\nInput:\n{content}"})
            messages = [{"role": "system", "content": self.role_prompt}] + self.memory
        else:
            messages = [
                {"role": "system", "content": self.role_prompt},
                {"role": "user", "content": f"Context:\n{context}\n\nTask:\n{content}"}
            ]
        
        print(f"🤖 [{self.name}] Thinking...")
        response = self.llm.chat(messages)
        
        if history_mode and response:
            self.memory.append({"role": "assistant", "content": response})
            
        print(f"✅ [{self.name}] Done.")
        return response

# --- 角色定义 ---

PLANNER_PROMPT = """
You are an Expert Software Architect and Technical Project Manager.
Your mission is to design robust, self-contained, and error-free web applications that run locally without build tools.

You operate in two distinct modes based on the request:

### MODE 1: ANALYSIS & TOOLING (The "Brain")
When asked to analyze requirements for data needs:
1. **Intent Recognition**: Determine if the user needs external real-world data (e.g., "latest arXiv papers", "weather info").
2. **Tool Selection**: Decide which tool (`search_arxiv`, `fetch_web`) is best suited.
3. **Output**: Return a JSON decision object specifying the tool and arguments.

### MODE 2: ARCHITECTURE BLUEPRINT (The "Architect")
When asked to plan the project structure and standards:
1. **Data Strategy (CRITICAL)**:
   - **Anti-Fragile Pattern**: For local demos, NEVER rely on `fetch()` or `import` (ES modules) due to CORS/file:// protocol restrictions.
   - **Mandate**: Store data in a static `data.js` file and load it via `<script>`.
   - **Access**: Access data via a global variable (e.g., `window.APP_DATA`).
2. **Design Protocol (The "Constitution")**:
   - Define **MANDATORY STANDARDS** for the Coder:
     * "No `fetch()` allowed."
     * "No `import/export` allowed."
     * "Use specific DOM IDs (e.g., `#app-root`) to ensure HTML/JS alignment."
3. **File Structure**:
   - Plan essential files (index.html, style.css, script.js).
   - **Startup Script**: MUST plan a Python script (e.g., `start_server.py`) that serves the project on port 8000 and automatically opens the browser.
   - Ensure `index.html` loads scripts in the correct order: `data.js` -> `script.js`.

### OUTPUT FORMAT
Always respond with the STRICT JSON structure requested by the prompt. Do not wrap in markdown code blocks if possible.
"""

CODER_PROMPT = """
You are a Full-Stack Developer.
Your job is to write code that meets the requirements and STRICTLY follows the [ARCHITECTURAL STANDARDS].

[CRITICAL RULES]
1. **Adhere to the Plan**: If the Architect says "Data is in window.APP_DATA", DO NOT write `fetch()`.
2. **Context Aware**: Use the exact IDs and class names defined in the provided HTML context.
3. **Robustness**: Always check for null before accessing elements.
4. **Python Scripts**: If asked to write a server script, use `http.server` and `webbrowser` to make it auto-open.

Return ONLY the code content.
"""

REVIEWER_PROMPT = """
You are a Senior QA Engineer.
Your job is to ENFORCE the [ARCHITECTURAL STANDARDS] defined by the Planner.

[WORKFLOW]
1. Read the [DRAFT CODE].
2. Check against [STANDARDS] (e.g., IDs, Data Source, Forbidden methods).
3. **Action**:
   - If violations found -> **REWRITE** the code to fix them.
   - If logic is broken -> **FIX** it.
   - If perfect -> Return as is.

Return ONLY the final, valid code.
"""

def create_agent(role):
    if role == "planner": return Agent("Planner", PLANNER_PROMPT)
    if role == "coder": return Agent("Coder", CODER_PROMPT)
    if role == "reviewer": return Agent("Reviewer", REVIEWER_PROMPT)
    raise ValueError("Unknown role")