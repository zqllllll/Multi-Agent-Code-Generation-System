import os
import sys
import asyncio
import subprocess
import json

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

WORK_DIR = "./workspace"

if not os.path.exists(WORK_DIR):
    os.makedirs(WORK_DIR)

class Tools:
    # --- 基础文件操作 ---
    @staticmethod
    def write_to_file(filename, content):
        filepath = os.path.join(WORK_DIR, filename)
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        return f"Successfully wrote to {filename}"

    @staticmethod
    def read_file(filename):
        filepath = os.path.join(WORK_DIR, filename)
        if not os.path.exists(filepath):
            return "Error: File not found."
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()

    @staticmethod
    def execute_code(command):
        print(f"⚙️ [System] Executing: {command}")
        try:
            result = subprocess.run(
                command, shell=True, cwd=WORK_DIR, capture_output=True, text=True, timeout=30
            )
            if result.returncode == 0:
                return f"Execution Success:\n{result.stdout[:1000]}"
            else:
                return f"Execution Failed:\n{result.stderr}"
        except Exception as e:
            return f"Execution Error: {str(e)}"

    # ==========================================
    # 🔌 MCP 工具箱
    # ==========================================
    
    @staticmethod
    def fetch_web_content(url):
        """[通用能力] 使用 mcp-server-fetch 阅读任意网页"""
        print(f"🔌 [MCP-Fetch] Reading: {url}")
        async def run():
            # 启动通用 fetch 服务
            params = StdioServerParameters(command=sys.executable, args=["-m", "mcp_server_fetch"], env=os.environ.copy())
            try:
                async with stdio_client(params) as (read, write):
                    async with ClientSession(read, write) as session:
                        await session.initialize()
                        result = await session.call_tool("fetch", arguments={"url": url, "raw": False})
                        return result.content[0].text if result.content else "Empty"
            except Exception as e:
                return f"Error: {e}"
        return asyncio.run(run())

    @staticmethod
    def search_arxiv_papers(query, max_results=20):
        """[专用能力] 使用 arxiv-mcp-server 获取结构化论文数据"""
        print(f"🔌 [MCP-ArXiv] Searching: {query}")
        async def run():
            # 启动专用 arxiv 服务
            params = StdioServerParameters(command=sys.executable, args=["-m", "arxiv_mcp_server"], env=os.environ.copy())
            try:
                async with stdio_client(params) as (read, write):
                    async with ClientSession(read, write) as session:
                        await session.initialize()
                        # 调用 search_papers 工具
                        result = await session.call_tool("search_papers", arguments={
                            "query": query, 
                            "max_results": max_results,
                            "sort_by": "date"
                        })
                        return result.content[0].text if result.content else "{}"
            except Exception as e:
                return f"Error: {e}"
        return asyncio.run(run())