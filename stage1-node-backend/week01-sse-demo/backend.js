import fastify from 'fastify'
import cors from '@fastify/cors'

const app = fastify({ logger: true })

// 注册CORS跨域中间件
await app.register(cors, {
  origin: true,
  methods: ['GET', 'POST', 'OPTIONS']
})

// SSE流式接口
app.get('/stream/sse', async (req, reply) => {
  reply.headers({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  })

  const words = ['你好', '，', '欢迎学习AI流式通信', '\n', '这是Fastify实现的SSE逐字输出演示']
  const stream = new ReadableStream({
    async start(controller) {
      for (const chunk of words) {
        controller.enqueue(`data: ${chunk}\n\n`)
        await new Promise(resolve => setTimeout(resolve, 250))
      }
      controller.enqueue('data: [DONE]\n\n')
      controller.close()
    }
  })

  return reply.send(stream)
})

app.listen({ port: 3000, host: '0.0.0.0' })
console.log('服务启动地址：http://localhost:3000')