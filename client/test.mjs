import { startVitest } from 'vitest/node'
const ctx = await startVitest('test', [], {config:false,run:true,watch:false})
await ctx.close()
