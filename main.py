import json
import re
import os
import sys
import subprocess
import threading
import webbrowser
from agents import create_agent
from tools import Tools

# ==========================================
# 🔧 系统基础设施
# ==========================================
def clean_code_output(text):
    pattern = r"```(?:\w+)?\n(.*?)```"
    match = re.search(pattern, text, re.DOTALL)
    return match.group(1).strip() if match else text.strip()

def analyze_data_preview(data):
    """辅助生成数据摘要"""
    if isinstance(data, list):
        return f"List with {len(data)} items. Sample keys: {list(data[0].keys()) if data else 'None'}"
    if isinstance(data, dict):
        return f"Object with keys: {list(data.keys())}"
    return "Raw Text Data"

# 工具映射表
TOOLS_MAPPING = {
    "search_arxiv": Tools.search_arxiv_papers,
    "fetch_web": Tools.fetch_web_content
}

# ==========================================
# 🧠 智能编排器 (The Orchestrator)
# ==========================================
class Orchestrator:
    def __init__(self):
        print("==================================================")
        print("🚀 AI 智能编排器 (Context-Aware Edition)")
        print("==================================================")
        
        self.project_name = input("\n📁 Project Name: ").strip() or "ai_app"
        self.project_path = f"workspace/{self.project_name}"
        
        if os.path.exists(self.project_path):
            print(f"📂 Loading existing project '{self.project_name}'...")
            self.is_new = False
            self.requirements = "Continue development"
        else:
            self.is_new = True
            self.requirements = input("\n💡 Requirement: ").strip()
            if not self.requirements: sys.exit()

        self.planner = create_agent("planner")
        self.coder = create_agent("coder")
        self.reviewer = create_agent("reviewer")
        
        # 运行时上下文
        self.context = {
            "standards": "",      
            "data_payload": None, 
            "file_plan": [],
            "entry_point": "start_server.py" # 默认启动文件，会被 Planner 覆盖
        }

    def start(self):
        if self.is_new:
            self._phase_analysis()      # 1. 意图分析
            self._phase_blueprint()     # 2. 架构规划 (含启动脚本规划)
            self._phase_development()   # 3. 编码 (含启动脚本生成)
            self._phase_launch()        # 4. 启动 (执行 Agent 生成的脚本)
        else:
            self._restore_context()
            self._phase_launch()
            
        self._phase_interactive()       # 5. 持续交互

    # ----------------------------------------------------------------
    # Phase 1: 意图分析
    # ----------------------------------------------------------------
    def _phase_analysis(self):
        print("\n--- Phase 1: Intent & Tooling ---")
        
        prompt = f"""
        Requirement: "{self.requirements}"
        Available Tools: {list(TOOLS_MAPPING.keys())}
        
        Do you need to gather external data?
        Return JSON: {{ "use_tool": bool, "tool_name": "...", "tool_args": "..." }}
        """
        
        try:
            resp = self.planner.work(prompt, history_mode=False)
            decision = json.loads(clean_code_output(resp))
            
            if decision.get("use_tool"):
                tool_name = decision["tool_name"]
                args = decision["tool_args"]
                print(f"🎯 Planner invoking tool: {tool_name}('{args}')")
                
                if tool_name in TOOLS_MAPPING:
                    func = TOOLS_MAPPING[tool_name]
                    if tool_name == "search_arxiv":
                        raw_result = func(args, max_results=15)
                    else:
                        raw_result = func(args)
                    
                    try:
                        parsed = json.loads(raw_result)
                        self.context["data_payload"] = parsed.get("papers", parsed) if isinstance(parsed, dict) else parsed
                        print(f"✅ Data fetched. Type: {type(self.context['data_payload']).__name__}")
                    except:
                        self.context["data_payload"] = raw_result
                else:
                    print(f"⚠️ Unknown tool: {tool_name}")
            else:
                print("🎨 No external tools required.")
        except Exception as e:
            print(f"⚠️ Analysis failed: {e}")

    # ----------------------------------------------------------------
    # Phase 2: 架构蓝图
    # ----------------------------------------------------------------
    def _phase_blueprint(self):
        print("\n--- Phase 2: Architecture & Strategy ---")
        
        data_preview = analyze_data_preview(self.context["data_payload"]) if self.context["data_payload"] else "None"
        
        # 要求 Planner 明确定义 entry_point 和启动脚本
        prompt = f"""
        Requirement: "{self.requirements}"
        Data Available: {data_preview}
        
        Task:
        1. **Data Strategy**: Decide how to handle data (e.g., save to `data.js`).
        2. **Standards**: Define coding rules (IDs, No fetch).
        3. **File Plan**: List files. **MUST include a Python startup script** (e.g., `start_server.py`) to serve `index.html`.
        4. **Entry Point**: Specify which file starts the app.
        
        Return JSON:
        {{
            "data_strategy": {{ "action": "save_to_file", "filename": "data.js", "variable_name": "window.APP_DATA" }},
            "standards": "...",
            "entry_point": "start_server.py", 
            "files": [ 
                {{"file": "index.html", "description": "..."}},
                {{"file": "start_server.py", "description": "Python script to serve current directory on port 8000 and open browser"}}
            ]
        }}
        """
        
        try:
            resp = self.planner.work(prompt, history_mode=False)
            blueprint = json.loads(clean_code_output(resp))
            
            # 1. 执行数据策略
            strategy = blueprint.get("data_strategy", {})
            if strategy.get("action") == "save_to_file" and self.context["data_payload"]:
                fname = strategy.get("filename", "data.js")
                var_name = strategy.get("variable_name", "window.APP_DATA")
                if not os.path.exists(self.project_path): os.makedirs(self.project_path)
                content = f"// Generated by AI\n{var_name} = {json.dumps(self.context['data_payload'], indent=2)};"
                Tools.write_to_file(f"{self.project_name}/{fname}", content)
                print(f"✅ Executed Data Strategy: Saved to {fname}")
            
            # 2. 保存上下文
            self.context["standards"] = blueprint.get("standards", "")
            self.context["file_plan"] = blueprint.get("files", [])
            self.context["entry_point"] = blueprint.get("entry_point", "start_server.py")
            
            print("📜 **Architectural Standards:**")
            print(self.context["standards"])
            print(f"🚀 **Planned Entry Point:** {self.context['entry_point']}")
            
        except Exception as e:
            print(f"❌ Blueprint failed: {e}")
            self.context["file_plan"] = [{"file": "index.html", "description": "Fallback"}]

    # ----------------------------------------------------------------
    # Phase 3: 开发循环
    # ----------------------------------------------------------------
    def _phase_development(self):
        print("\n--- Phase 3: Development Loop ---")
        
        structure = json.dumps(self.context["file_plan"], indent=2)
        
        for file_info in self.context["file_plan"]:
            fname = file_info['file']
            if fname == "data.js": continue
            
            print(f"\n👉 Building: {fname}")
            
            coder_task = f"""
            Write code for '{fname}'.
            Description: {file_info['description']}
            Project Structure: {structure}
            
            [ARCHITECTURAL STANDARDS]:
            {self.context['standards']}
            """
            draft_code = clean_code_output(self.coder.work(coder_task, history_mode=False))
            
            print(f"🔍 [Reviewer] Auditing {fname}...")
            review_task = f"""
            Review code against standards.
            [CODE]:
            {draft_code}
            [STANDARDS]:
            {self.context['standards']}
            Task: Fix violations. Return FIXED code only.
            """
            final_code = clean_code_output(self.reviewer.work(review_task, history_mode=False))
            
            Tools.write_to_file(f"{self.project_name}/{fname}", final_code)
            print(f"💾 {fname} saved.")

    # ----------------------------------------------------------------
    # Phase 4: 启动
    # ----------------------------------------------------------------
    def _phase_launch(self):
        print("\n--- Phase 4: Launching ---")
        
        launcher_file = self.context.get("entry_point", "start_server.py")
        launcher_path = f"{self.project_name}/{launcher_file}"
        
        if not os.path.exists(f"workspace/{launcher_path}"):
            print(f"⚠️ Launcher '{launcher_path}' not found. Asking Coder to generate fallback...")
            fallback_code = clean_code_output(self.coder.work("Write a python script to serve http at port 8000 and open browser.", history_mode=False))
            Tools.write_to_file(launcher_path, fallback_code)
        
        print(f"🚀 Executing {launcher_file}...")
        try:
            if os.name == 'nt': 
                os.system(f"start /B python workspace/{launcher_path}")
            else: 
                os.system(f"python workspace/{launcher_path} &")
            print("👉 Server executed.")
        except Exception as e:
            print(f"❌ Execution failed: {e}")

    # ----------------------------------------------------------------
    # Phase 5: 持续交互
    # ----------------------------------------------------------------
    def _phase_interactive(self):
        print("\n" + "="*50)
        print("💬 Interactive Mode: Chat with your Project")
        print("Commands: 'modify style', 'add feature', 'exit'")
        print("="*50)
        
        while True:
            user_input = input(f"\n🤖 [{self.project_name}] > ").strip()
            if user_input.lower() in ['exit', 'quit']: break
            if not user_input: continue
            
            print("🤔 Analyzing request and scanning project...")
            
            # 1. 扫描当前项目状态 (构建“全知”上下文)
            project_context = ""
            project_files = {}
            try:
                valid_extensions = ('.html', '.js', '.css', '.py', '.json')
                all_files = [f for f in os.listdir(self.project_path) if f.endswith(valid_extensions)]
                
                for f in all_files:
                    # 读取内容，如果是 data.js 这种大文件，可以截断
                    content = Tools.read_file(f"{self.project_name}/{f}")
                    project_files[f] = content
                    if f == "data.js": 
                        content = content[:500] + "\n...[Truncated Data]..."
                    project_context += f"\n--- FILENAME: {f} ---\n{content}\n"
            except Exception as e:
                print(f"⚠️ Scan failed: {e}")
            
            # 2. 决策：要改哪些文件？
            identify_prompt = f"""
            User Request: "{user_input}"
            Current Project Files: {list(project_files.keys())}
            
            Task: Identify which file(s) need modification.
            Return ONLY the filename(s) separated by comma.
            """
            target_files = clean_code_output(self.planner.work(identify_prompt, history_mode=False)).split(',')
            target_files = [f.strip() for f in target_files if f.strip() in project_files]
            
            if not target_files:
                print(f"⚠️  Agent could not identify target files.")
                continue
            
            print(f"🎯 Targets: {target_files}")
            
            # 3. 逐个修改
            for fname in target_files:
                print(f"📖 Modifying {fname}...")
                try:
                    old_code = project_files[fname]
                    
                    modify_task = f"""
                    Task: Update '{fname}' based on request: "{user_input}"
                    
                    [FULL PROJECT CONTEXT]:
                    {project_context}
                    
                    [TARGET FILE - CURRENT CODE]:
                    {old_code}
                    
                    [ARCHITECTURAL STANDARDS]:
                    {self.context.get('standards', 'Maintain existing patterns. No fetch() if data.js exists.')}
                    """
                    draft = clean_code_output(self.coder.work(modify_task, history_mode=True))
                    
                    # Reviewer 审查
                    audit_task = f"""
                    Ensure this update works and follows standards.
                    Code:
                    {draft}
                    Standards:
                    {self.context.get('standards','')}
                    """
                    final = clean_code_output(self.reviewer.work(audit_task, history_mode=False))
                    
                    Tools.write_to_file(f"{self.project_name}/{fname}", final)
                    print(f"✅ {fname} updated.")
                    
                    # 更新内存中的上下文，供下一个文件使用
                    project_files[fname] = final 
                    project_context = project_context.replace(old_code, final)
                    
                except Exception as e:
                    print(f"❌ Error modifying {fname}: {e}")

    # ----------------------------------------------------------------
    # Context Restoration
    # ----------------------------------------------------------------
    def _restore_context(self):
        """智能恢复上下文：主动分析项目结构"""
        print("🔄 Restoring context from existing files...")
        self.context["standards"] = "Maintain existing architecture and IDs."
        
        # 1. 探测数据模式
        if os.path.exists(f"{self.project_path}/data.js"):
            self.context["standards"] += "\n- Data Strategy: Load `data.js` via <script>."
            self.context["standards"] += "\n- Forbidden: `fetch()`, `import` (modules)."
            self.context["standards"] += "\n- Data Source: `window.APP_DATA`."
            print("   -> Detected data.js pattern (No-Fetch Mode).")

        # 2. 探测 HTML ID (防止 Agent 幻觉)
        if os.path.exists(f"{self.project_path}/index.html"):
            try:
                content = Tools.read_file(f"{self.project_name}/index.html")
                # 简单提取 ID
                ids = re.findall(r'id=["\']([^"\']+)["\']', content)
                if ids:
                    self.context["standards"] += f"\n- Existing DOM IDs: {', '.join(ids)}"
                    print(f"   -> Found IDs: {ids[:3]}...")
            except: pass

        # 3. 探测入口文件
        if os.path.exists(f"{self.project_path}/start_server.py"):
            self.context["entry_point"] = "start_server.py"
        elif os.path.exists(f"{self.project_path}/main.py"):
             self.context["entry_point"] = "main.py"

if __name__ == "__main__":
    app = Orchestrator()
    app.start()