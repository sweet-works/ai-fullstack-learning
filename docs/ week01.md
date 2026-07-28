# stage1-week01｜SSE 流式通信学习笔记
## 核心知识点
1. SSE（Server-Sent Events）：基于HTTP的**服务端单向长连接**，持续向客户端推送数据
2. ReadableStream：原生流式对象，支持分块传输，无需等待完整响应
3. SSE协议规范：消息格式 `data: xxx\n\n`，双换行标识一条消息结束

## 两种前端消费方案对比
1. EventSource
✅ 使用简单，浏览器自带自动重连
❌ **仅支持GET请求**、不方便自定义请求头、无法携带请求body
❌ 不支持Token鉴权，长文本参数受URL长度限制

2. Fetch + ReadableStream（AI项目首选）
✅ 支持 GET / POST，可自定义 Header，携带 Authorization 鉴权
✅ 对流数据拥有完全控制权，可自定义传输协议
❌ 无自动重连，断线逻辑需要自行编码

## SSE vs WebSocket
- SSE：单向推送，复用普通HTTP，部署简单；适合AI对话、消息通知
- WebSocket：双向实时通信，需要协议升级；适合聊天室、多人协同编辑

## 踩坑记录
1. 前后端端口不一致，浏览器触发CORS跨域；使用 @fastify/cors 解决
2. 不能直接使用 `file://` 本地文件协议打开HTML，必须启动静态Web服务
3. 终端启动Node服务后不能关闭，否则接口中断