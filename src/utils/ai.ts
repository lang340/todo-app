const API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY
const API_URL = import.meta.env.VITE_DEEPSEEK_API_URL || 'https://api.deepseek.com'

export async function decomposeTask(task: string): Promise<string[]> {
  if (!API_KEY) {
    throw new Error('请在 .env 文件中配置 VITE_DEEPSEEK_API_KEY')
  }

  const response = await fetch(`${API_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: `你是一个任务拆解助手。用户会给你一个任务描述，你需要将其拆解为 3-5 个具体、可执行的子任务。

请直接返回 JSON 数组，不要包含其他文字。格式如下：
["子任务1", "子任务2", "子任务3"]

示例：
用户：准备明天的会议
返回：["制作会议PPT", "准备会议议程", "发送会议邀请", "预订会议室"]`,
        },
        {
          role: 'user',
          content: task,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`API 调用失败: ${response.status} ${error}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) {
    throw new Error('API 返回内容为空')
  }

  try {
    // 尝试直接解析 JSON
    const tasks = JSON.parse(content)
    if (Array.isArray(tasks) && tasks.every(t => typeof t === 'string')) {
      return tasks
    }
    throw new Error('返回格式不正确')
  } catch {
    // 如果直接解析失败，尝试提取 JSON 部分
    const match = content.match(/\[[\s\S]*\]/)
    if (match) {
      const tasks = JSON.parse(match[0])
      if (Array.isArray(tasks) && tasks.every(t => typeof t === 'string')) {
        return tasks
      }
    }
    throw new Error('无法解析 AI 返回的内容')
  }
}
