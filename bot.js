const {Telegraf}=require('telegraf')
const apicall=require('./gemini.js')
const dotenv=require('dotenv')
dotenv.config()
const bot=new Telegraf(process.env.BOT_TOKEN)
bot.start((ctx)=>{
    ctx.reply('Welcome to the bot!')
   
})

bot.command('location',(ctx)=>{
     ctx.replyWithLocation(16.250741932880032, 74.51432166694624)

})

bot.command('image',(ctx)=>{
    ctx.replyWithPhoto({source:'C:\\Users\\KLEBCA\\Pictures\\Screenshots\\Screenshot 2026-12-22 115418.png'})
})

bot.on('text',async(ctx)=>{
   let response = await apicall(ctx.message.text);
    ctx.reply(response)

})

bot.launch()
console.log('Bot is running...')