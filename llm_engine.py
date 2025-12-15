import os
import requests
import json
import urllib3


urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# API KEY 和 URL
API_KEY = "your_api_key" 
BASE_URL = "https://api.your_api.com" 

class LLMEngine:
    def __init__(self, model_name="deepseek-chat"):
        self.api_key = API_KEY
        self.base_url = BASE_URL
        self.model = model_name

    def chat(self, messages, temperature=0.7):
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        data = {
            "model": self.model,
            "messages": messages,
            "temperature": temperature,
            "stream": False
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/chat/completions", 
                headers=headers, 
                json=data,
                verify=False
            )
            
            # 打印详细错误
            if response.status_code != 200:
                print(f"Server Error: {response.status_code} - {response.text}")
                return None
                
            result = response.json()
            return result['choices'][0]['message']['content']
            
        except Exception as e:
            print(f"Error calling LLM: {e}")
            return None

if __name__ == "__main__":
    llm = LLMEngine()
    print("正在尝试连接 DeepSeek...")
    reply = llm.chat([{"role": "user", "content": "你好，请回复'连接成功'"}])
    print(f"AI回复: {reply}")