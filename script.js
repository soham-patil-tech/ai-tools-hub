/* =======================
   100 UNIQUE FREE AI TOOLS
   ======================= */

const tools = [

/* ===== CHAT & SEARCH (15) ===== */
{ name:"ChatGPT", category:"chat", link:"https://chat.openai.com", tags:["chat","assistant"], description:"Free conversational AI assistant." },
{ name:"Claude", category:"chat", link:"https://claude.ai", tags:["chat","writing"], description:"Helpful AI for reasoning and writing." },
{ name:"Perplexity AI", category:"chat", link:"https://perplexity.ai", tags:["search","chat"], description:"AI-powered search with citations." },
{ name:"Microsoft Copilot", category:"chat", link:"https://copilot.microsoft.com", tags:["chat"], description:"Microsoft’s AI assistant." },
{ name:"Poe", category:"chat", link:"https://poe.com", tags:["chat"], description:"Access multiple AI models in one place." },
{ name:"YouChat", category:"chat", link:"https://you.com", tags:["chat","search"], description:"AI chat with live web search." },
{ name:"Pi AI", category:"chat", link:"https://pi.ai", tags:["assistant"], description:"Personal AI companion." },
{ name:"HuggingChat", category:"chat", link:"https://huggingface.co/chat", tags:["open-source"], description:"Open-source AI chat assistant." },
{ name:"OpenAssistant", category:"chat", link:"https://open-assistant.io", tags:["open-source"], description:"Community-driven AI assistant." },
{ name:"Meta AI", category:"chat", link:"https://ai.meta.com", tags:["chat"], description:"AI assistant by Meta." },
{ name:"Gemini", category:"chat", link:"https://gemini.google.com", tags:["chat"], description:"Google’s AI assistant." },
{ name:"Replika", category:"chat", link:"https://replika.ai", tags:["chatbot"], description:"AI companion chatbot." },
{ name:"Character AI", category:"chat", link:"https://character.ai", tags:["chatbot"], description:"Chat with AI characters." },
{ name:"Komo AI", category:"chat", link:"https://komo.ai", tags:["search"], description:"AI-powered search engine." },
{ name:"Phind", category:"chat", link:"https://phind.com", tags:["search","dev"], description:"AI search for developers." },
{ name:"Msty", category:"chat", link:"https://msty.app", tags:["chat","local"], description:"Local AI chat app for desktop." },
{ name:"OpenRouter Chat", category:"chat", link:"https://openrouter.ai", tags:["chat","models"], description:"Chat with many AI models in one place." },
{ name:"Neeva AI", category:"chat", link:"https://neeva.com", tags:["search"], description:"Private AI-powered search engine." },
{ name:"Andi Search", category:"chat", link:"https://andisearch.com", tags:["search","chat"], description:"Conversational AI search assistant." },
{ name:"ChatSonic", category:"chat", link:"https://writesonic.com/chat", tags:["chat","search"], description:"Real-time AI chat with Google search integration." },
{ name:"Frank AI", category:"chat", link:"https://franks.ai", tags:["assistant","chat"], description:"AI assistant for search, writing, and Q&A." },
{ name:"Ask AI", category:"chat", link:"https://askaichat.app", tags:["chat","assistant"], description:"Simple AI chat assistant for everyday questions." },
{ name:"Elicit", category:"chat", link:"https://elicit.org", tags:["research","search"], description:"AI research assistant for finding academic papers." },
{ name:"Altworthy MCP", category:"chat", link:"https://altworthy.com/agents", tags:["search","software","alternatives","mcp"], description:"Find alternatives to Big Tech apps in an AI assistant and compare prices and ownership with dated sources." },
{ name:"DeepSeek Chat", category:"chat", link:"https://chat.deepseek.com", tags:["chat","reasoning"], description:"Powerful open AI chat with strong reasoning." },
{ name:"Qwen Chat", category:"chat", link:"https://chat.qwen.ai", tags:["chat","llm"], description:"Alibaba’s advanced AI chat assistant." },
{ name:"Groq Chat", category:"chat", link:"https://groq.com", tags:["chat","fast"], description:"Ultra-fast AI chat using Groq hardware." },
{ name:"Kagi Assistant", category:"chat", link:"https://kagi.com", tags:["search","privacy"], description:"Privacy-focused AI search and assistant." },
{ name:"ChatHub", category:"chat", link:"https://chathub.gg", tags:["chat","multi-model"], description:"Chat with multiple AI models side-by-side." },

   


/* ===== IMAGE & DESIGN (20) ===== */
{ name:"Leonardo AI", category:"image", link:"https://leonardo.ai", tags:["image","art"], description:"AI image generation platform." },
{ name:"Adobe Firefly", category:"image", link:"https://firefly.adobe.com", tags:["design"], description:"AI-powered creative design tools." },
{ name:"Canva AI", category:"image", link:"https://canva.com", tags:["design"], description:"AI tools for design and visuals." },
{ name:"Playground AI", category:"image", link:"https://playgroundai.com", tags:["image"], description:"Free AI image creation." },
{ name:"Craiyon", category:"image", link:"https://craiyon.com", tags:["image"], description:"Text-to-image AI generator." },
{ name:"NightCafe", category:"image", link:"https://nightcafe.studio", tags:["art"], description:"AI art generator." },
{ name:"Dream by Wombo", category:"image", link:"https://dream.ai", tags:["art"], description:"Create AI artwork easily." },
{ name:"Lexica", category:"image", link:"https://lexica.art", tags:["search"], description:"Search and generate AI images." },
{ name:"Artbreeder", category:"image", link:"https://artbreeder.com", tags:["image"], description:"Blend images using AI." },
{ name:"Pixlr", category:"image", link:"https://pixlr.com", tags:["editing"], description:"Online photo editor with AI." },
{ name:"Photopea", category:"image", link:"https://photopea.com", tags:["editing"], description:"Advanced online photo editor." },
{ name:"Remove.bg", category:"image", link:"https://remove.bg", tags:["background"], description:"Remove image backgrounds automatically." },
{ name:"Cleanup Pictures", category:"image", link:"https://cleanup.pictures", tags:["editing"], description:"Remove objects from photos." },
{ name:"Upscayl", category:"image", link:"https://upscayl.org", tags:["upscale"], description:"Free AI image upscaler." },
{ name:"Fotor AI", category:"image", link:"https://fotor.com", tags:["editing"], description:"AI photo editing tools." },
{ name:"DeepAI Image", category:"image", link:"https://deepai.org", tags:["image"], description:"Simple AI image APIs." },
{ name:"Designs.ai", category:"image", link:"https://designs.ai", tags:["design"], description:"AI-powered design suite." },
{ name:"Khroma", category:"image", link:"https://khroma.co", tags:["colors"], description:"AI color palette generator." },
{ name:"Let's Enhance", category:"image", link:"https://letsenhance.io", tags:["upscale"], description:"Enhance image quality using AI." },
{ name:"BG Eraser", category:"image", link:"https://bgeraser.com", tags:["background"], description:"Remove background from images." },
{ name:"Ideogram", category:"image", link:"https://ideogram.ai", tags:["image","text"], description:"AI image generator with accurate text." },
{ name:"BlueWillow", category:"image", link:"https://www.bluewillow.ai", tags:["image","art"], description:"Free AI art generator on Discord." },
{ name:"StockImg AI", category:"image", link:"https://stockimg.ai", tags:["image","branding"], description:"Generate logos, posters, and stock images." },
{ name:"Illustroke", category:"image", link:"https://illustroke.com", tags:["svg","icons"], description:"Generate vector illustrations using AI." },
{ name:"Mage Space", category:"image", link:"https://www.mage.space", tags:["image","art"], description:"Free Stable Diffusion-based image generator." },
{ name:"Dzine AI", category:"image", link:"https://dzine.ai", tags:["design","image"], description:"AI-powered design and image editing platform." },
{ name:"PicWish", category:"image", link:"https://picwish.com", tags:["editing","background"], description:"AI photo editor and background remover." },
{ name:"AutoDraw", category:"image", link:"https://www.autodraw.com", tags:["drawing","ai"], description:"AI-assisted drawing tool by Google." },
{ name:"Fooocus", category:"image", link:"https://github.com/lllyasviel/Fooocus", tags:["image","open-source"], description:"Local AI image generation made easy." },
{ name:"Krea AI", category:"image", link:"https://krea.ai", tags:["image","realtime"], description:"Real-time AI image generation & enhancement." },
{ name:"Vectorizer AI", category:"image", link:"https://vectorizer.ai", tags:["svg","image"], description:"Convert images into vector SVGs." },
{ name:"Pixelcut", category:"image", link:"https://pixelcut.ai", tags:["background","ecommerce"], description:"AI image editing for product photos." },
{ name:"Recraft AI", category:"image", link:"https://recraft.ai", tags:["design","branding"], description:"AI for vector art, icons, and branding." },


/* ===== VIDEO (15) ===== */
{ name:"Runway ML", category:"video", link:"https://runwayml.com", tags:["video"], description:"AI video generation & editing." },
{ name:"Pictory", category:"video", link:"https://pictory.ai", tags:["video"], description:"Turn text into videos." },
{ name:"Fliki", category:"video", link:"https://fliki.ai", tags:["video","tts"], description:"Text to video with voice." },
{ name:"CapCut", category:"video", link:"https://capcut.com", tags:["editing"], description:"AI-powered video editor." },
{ name:"Descript", category:"video", link:"https://descript.com", tags:["editing"], description:"Edit video by editing text." },
{ name:"VEED", category:"video", link:"https://veed.io", tags:["video"], description:"Online video editor with AI." },
{ name:"InVideo", category:"video", link:"https://invideo.io", tags:["video"], description:"AI video creation platform." },
{ name:"Kapwing", category:"video", link:"https://kapwing.com", tags:["editing"], description:"Collaborative video editor." },
{ name:"FlexClip", category:"video", link:"https://flexclip.com", tags:["video"], description:"Easy online video maker." },
{ name:"Lumen5", category:"video", link:"https://lumen5.com", tags:["video"], description:"AI video content creation." },
{ name:"Animoto", category:"video", link:"https://animoto.com", tags:["video"], description:"Drag-and-drop video maker." },
{ name:"Clipchamp", category:"video", link:"https://clipchamp.com", tags:["editing"], description:"Microsoft’s video editor." },
{ name:"Vizard AI", category:"video", link:"https://vizard.ai", tags:["shorts"], description:"AI video repurposing tool." },
{ name:"Opus Clip", category:"video", link:"https://opus.pro", tags:["shorts"], description:"Turn long videos into shorts." },
{ name:"Wisecut", category:"video", link:"https://wisecut.video", tags:["editing"], description:"Automatic video editing AI." },
{ name:"Synthesia", category:"video", link:"https://www.synthesia.io", tags:["avatar","video"], description:"Create AI avatar videos from text." },
{ name:"HeyGen", category:"video", link:"https://www.heygen.com", tags:["avatar","video"], description:"AI spokesperson & avatar video generator." },
{ name:"Tavus", category:"video", link:"https://www.tavus.io", tags:["personalized","video"], description:"Personalized AI video generation." },
{ name:"Pika Labs", category:"video", link:"https://pika.art", tags:["video","generation"], description:"Text-to-video AI generator." },
{ name:"Vidyo AI", category:"video", link:"https://vidyo.ai", tags:["shorts","video"], description:"Create short clips from long videos using AI." },
{ name:"Rotor Videos", category:"video", link:"https://rotorvideos.com", tags:["music","video"], description:"AI video creator for music promotion." },
{ name:"Elai.io", category:"video", link:"https://elai.io", tags:["avatar","video"], description:"AI-generated presenter videos from text." },
{ name:"Moonvalley", category:"video", link:"https://moonvalley.ai", tags:["video","generation"], description:"Cinematic AI video generation." },
{ name:"Kaiber", category:"video", link:"https://kaiber.ai", tags:["video","music"], description:"AI videos from images & music." },
{ name:"Genmo", category:"video", link:"https://genmo.ai", tags:["video","generation"], description:"Next-gen AI video creation platform." },
{ name:"Sora (Preview)", category:"video", link:"https://openai.com/sora", tags:["video","text-to-video"], description:"Text-to-video AI by OpenAI (preview)." },
{ name:"DeepBrain AI", category:"video", link:"https://www.deepbrain.io", tags:["avatar","video"], description:"AI human video presenter platform." },



/* ===== WRITING (15) ===== */
{ name:"Grammarly", category:"writing", link:"https://grammarly.com", tags:["writing"], description:"Grammar and writing assistant." },
{ name:"QuillBot", category:"writing", link:"https://quillbot.com", tags:["rewrite"], description:"Paraphrasing and rewriting AI." },
{ name:"Rytr", category:"writing", link:"https://rytr.me", tags:["content"], description:"AI writing assistant." },
{ name:"Copy.ai", category:"writing", link:"https://copy.ai", tags:["marketing"], description:"Marketing copy generator." },
{ name:"Wordtune", category:"writing", link:"https://wordtune.com", tags:["rewrite"], description:"Rewrite and improve sentences." },
{ name:"Writesonic", category:"writing", link:"https://writesonic.com", tags:["content"], description:"AI content generator." },
{ name:"Sudowrite", category:"writing", link:"https://sudowrite.com", tags:["story"], description:"Creative writing AI." },
{ name:"INK", category:"writing", link:"https://inkforall.com", tags:["seo"], description:"SEO-focused writing assistant." },
{ name:"Hemingway App", category:"writing", link:"https://hemingwayapp.com", tags:["writing"], description:"Improve text readability." },
{ name:"Notion AI", category:"writing", link:"https://notion.so", tags:["notes"], description:"AI writing inside Notion." },
{ name:"ChatPDF", category:"writing", link:"https://chatpdf.com", tags:["pdf"], description:"Chat with PDF documents." },
{ name:"Smodin", category:"writing", link:"https://smodin.io", tags:["writing"], description:"Essay and text generator." },
{ name:"TextCortex", category:"writing", link:"https://textcortex.com", tags:["writing"], description:"AI writing and rewriting." },
{ name:"Paperpal", category:"writing", link:"https://paperpal.com", tags:["academic"], description:"Academic writing assistant." },
{ name:"AI Dungeon", category:"writing", link:"https://aidungeon.io", tags:["story"], description:"AI-powered storytelling." },
{ name:"Jenni AI", category:"writing", link:"https://jenni.ai", tags:["academic","writing"], description:"AI writing assistant for research papers." },
{ name:"Scite AI", category:"writing", link:"https://scite.ai", tags:["research","citations"], description:"AI for smart research citations." },
{ name:"Anyword", category:"writing", link:"https://anyword.com", tags:["marketing","copy"], description:"Data-driven AI copywriting platform." },
{ name:"DeepL Write", category:"writing", link:"https://www.deepl.com/write", tags:["writing","rewrite"], description:"AI writing improvement tool by DeepL." },
{ name:"Writecream", category:"writing", link:"https://writecream.com", tags:["marketing","writing"], description:"AI content and email generator." },
{ name:"Essaybot", category:"writing", link:"https://essaybot.com", tags:["essay","writing"], description:"AI-assisted essay writing tool." },
{ name:"LongShot AI", category:"writing", link:"https://longshot.ai", tags:["content","seo"], description:"AI long-form content generator." },
{ name:"Scholarcy", category:"writing", link:"https://www.scholarcy.com", tags:["research","summary"], description:"Summarize academic papers instantly." },
{ name:"Explainpaper", category:"writing", link:"https://explainpaper.com", tags:["research","pdf"], description:"Explain complex research papers using AI." },
{ name:"Paraphraser.io", category:"writing", link:"https://paraphraser.io", tags:["rewrite","writing"], description:"AI paraphrasing tool." },
{ name:"Content at Scale", category:"writing", link:"https://contentatscale.ai", tags:["seo","content"], description:"Long-form SEO content generator." },
{ name:"GhostWrite AI", category:"writing", link:"https://ghostwrite.ai", tags:["emails","writing"], description:"AI writing assistant for emails & content." },

   

/* ===== CODE, AUDIO, PRODUCTIVITY (20) ===== */
{ name:"GitHub Copilot", category:"code", link:"https://github.com/features/copilot", tags:["code"], description:"AI coding assistant." },
{ name:"Blackbox AI", category:"code", link:"https://blackbox.ai", tags:["code"], description:"AI code generation." },
{ name:"Codeium", category:"code", link:"https://codeium.com", tags:["code"], description:"Free AI code completion." },
{ name:"Tabnine", category:"code", link:"https://tabnine.com", tags:["code"], description:"AI autocomplete for developers." },
{ name:"Replit AI", category:"code", link:"https://replit.com", tags:["code"], description:"AI coding in the browser." },
{ name:"Cursor", category:"code", link:"https://cursor.sh", tags:["code"], description:"AI-powered code editor." },
{ name:"Hugging Face", category:"code", link:"https://huggingface.co", tags:["ml"], description:"Open ML model hub." },
{ name:"Amazon CodeWhisperer", category:"code", link:"https://aws.amazon.com/codewhisperer", tags:["code","assistant"], description:"AI coding companion by AWS." },
{ name:"Refact AI", category:"code", link:"https://refact.ai", tags:["code","refactor"], description:"AI-powered code refactoring assistant." },
{ name:"Pieces AI", category:"code", link:"https://pieces.app", tags:["code","snippets"], description:"Save, reuse, and generate code snippets with AI." },
{ name:"AskCodi", category:"code", link:"https://askcodi.com", tags:["code","assistant"], description:"AI coding assistant for multiple languages." },
{ name:"Warp AI", category:"code", link:"https://www.warp.dev", tags:["terminal","ai"], description:"AI-powered modern terminal for developers." },
{ name:"Sourcegraph Cody", category:"code", link:"https://sourcegraph.com/cody", tags:["code","assistant"], description:"AI assistant that understands large codebases." },
{ name:"Mutable AI", category:"code", link:"https://mutable.ai", tags:["code","refactor"], description:"AI-driven code refactoring and generation." },
{ name:"CodeGeeX", category:"code", link:"https://codegeex.ai", tags:["code","llm"], description:"Multilingual AI coding assistant." },
{ name:"Sweep AI", category:"code", link:"https://sweep.dev", tags:["github","automation"], description:"Fix GitHub issues automatically using AI." },
{ name:"Aider", category:"code", link:"https://aider.chat", tags:["cli","code"], description:"AI pair programmer in your terminal." },
{ name:"DeepSource AI", category:"code", link:"https://deepsource.com", tags:["code","quality"], description:"AI-powered code quality and security checks." },
{ name:"CodiumAI", category:"code", link:"https://www.codium.ai", tags:["testing","code"], description:"Generate meaningful test cases using AI." },
{ name:"Replit Ghostwriter", category:"code", link:"https://replit.com/site/ghostwriter", tags:["code","assistant"], description:"AI pair programmer inside Replit IDE." },
{ name:"TurboPilot", category:"code", link:"https://turbopilot.co", tags:["code","autocomplete"], description:"Fast AI autocomplete for developers." },

   /* ===== PRODUCTIVITY ===== */
{ name:"Taskade", category:"productivity", link:"https://taskade.com", tags:["tasks"], description:"AI task management." },
{ name:"ClickUp AI", category:"productivity", link:"https://clickup.com", tags:["tasks"], description:"AI-powered project management." },
{ name:"Trello", category:"productivity", link:"https://trello.com", tags:["tasks"], description:"Task boards with AI features." },
{ name:"Notion", category:"productivity", link:"https://notion.so", tags:["notes","workspace"], description:"All-in-one workspace for notes, tasks, docs, and wikis with AI." },
{ name:"Notion Calendar", category:"productivity", link:"https://www.notion.so/calendar", tags:["calendar","schedule"], description:"AI-powered smart calendar by Notion." },
{ name:"Mem AI", category:"productivity", link:"https://mem.ai", tags:["notes","knowledge"], description:"AI note-taking app that organizes knowledge automatically." },
{ name:"Motion", category:"productivity", link:"https://usemotion.com", tags:["tasks","calendar"], description:"AI schedules tasks and meetings automatically." },
{ name:"Reclaim AI", category:"productivity", link:"https://reclaim.ai", tags:["calendar","focus"], description:"Smart AI calendar for time blocking and focus." },
{ name:"Sunsama", category:"productivity", link:"https://sunsama.com", tags:["planning","tasks"], description:"Daily planning and work-life balance tool." },
{ name:"Todoist AI", category:"productivity", link:"https://todoist.com", tags:["tasks","planning"], description:"AI-powered task manager with natural language input." },
{ name:"TickTick", category:"productivity", link:"https://ticktick.com", tags:["tasks","pomodoro"], description:"Task manager with Pomodoro timer and habits." },
{ name:"Focusmate", category:"productivity", link:"https://focusmate.com", tags:["focus","accountability"], description:"Virtual co-working for deep focus sessions." },
{ name:"Forest", category:"productivity", link:"https://www.forestapp.cc", tags:["focus","habits"], description:"Stay focused by growing virtual trees." },
{ name:"Clockwise", category:"productivity", link:"https://www.getclockwise.com", tags:["calendar","meetings"], description:"AI that optimizes your calendar automatically." },
{ name:"Tana", category:"productivity", link:"https://tana.inc", tags:["notes","knowledge"], description:"AI-powered structured note-taking system." },
{ name:"Obsidian", category:"productivity", link:"https://obsidian.md", tags:["notes","knowledge"], description:"Markdown-based personal knowledge management system." },
{ name:"Reflect Notes", category:"productivity", link:"https://reflect.app", tags:["notes","thinking"], description:"AI note-taking for deep thinking and reflection." },
{ name:"Heptabase", category:"productivity", link:"https://heptabase.com", tags:["notes","visual"], description:"Visual knowledge management and thinking tool." },
{ name:"Any.do", category:"productivity", link:"https://www.any.do", tags:["tasks","calendar"], description:"Simple AI task management and reminders." },
{ name:"Akiflow", category:"productivity", link:"https://akiflow.com", tags:["tasks","calendar"], description:"Command-center for tasks and schedules." },
{ name:"Routine", category:"productivity", link:"https://routine.co", tags:["planning","focus"], description:"Plan tasks, calendar, and focus time in one app." },
{ name:"ClickUp Brain", category:"productivity", link:"https://clickup.com/ai", tags:["ai","tasks"], description:"AI assistant inside ClickUp for docs, tasks, and planning." },

   
{ name:"Zapier", category:"automation", link:"https://zapier.com", tags:["automation"], description:"Workflow automation." },
{ name:"IFTTT", category:"automation", link:"https://ifttt.com", tags:["automation"], description:"Automate everyday tasks." },
{ name:"n8n", category:"automation", link:"https://n8n.io", tags:["automation"], description:"Open-source workflow automation." },
{ name:"Otter.ai", category:"audio", link:"https://otter.ai", tags:["audio"], description:"AI meeting transcription." },
{ name:"Murf AI", category:"audio", link:"https://murf.ai", tags:["voice"], description:"AI voice generator." },
{ name:"ElevenLabs", category:"audio", link:"https://elevenlabs.io", tags:["voice"], description:"AI voice synthesis." },
{ name:"Soundraw", category:"audio", link:"https://soundraw.io", tags:["music"], description:"AI music generation." },
{ name:"Voicemaker", category:"audio", link:"https://voicemaker.in", tags:["tts","voice"], description:"Text-to-speech with natural AI voices." },
{ name:"LALAL.AI", category:"audio", link:"https://www.lalal.ai", tags:["audio","music"], description:"AI vocal and music source separation." },
{ name:"Audo Studio", category:"audio", link:"https://audo.ai", tags:["audio","cleanup"], description:"AI noise removal for audio." },
{ name:"Adobe Podcast AI", category:"audio", link:"https://podcast.adobe.com", tags:["audio","enhance"], description:"Enhance voice recordings using AI." },
{ name:"Podcastle", category:"audio", link:"https://podcastle.ai", tags:["podcast","audio"], description:"AI podcast recording and editing platform." },
{ name:"Speechify", category:"audio", link:"https://speechify.com", tags:["tts","voice"], description:"Text-to-speech with natural voices." },
{ name:"Descript Overdub", category:"audio", link:"https://www.descript.com/overdub", tags:["voice","clone"], description:"AI voice cloning for audio editing." },
{ name:"Krisp AI", category:"audio", link:"https://krisp.ai", tags:["noise","audio"], description:"AI noise cancellation for calls and recordings." },
{ name:"Auphonic", category:"audio", link:"https://auphonic.com", tags:["audio","post-production"], description:"Automatic audio leveling and cleanup." },
{ name:"Boomy", category:"audio", link:"https://boomy.com", tags:["music","ai"], description:"Create original AI music in seconds." },
{ name:"Ecrett Music", category:"audio", link:"https://ecrettmusic.com", tags:["music","background"], description:"Royalty-free AI music generator." },
{ name:"Voice.ai", category:"audio", link:"https://voice.ai", tags:["voice","realtime"], description:"Real-time AI voice changer." },
{ name:"Coqui TTS", category:"audio", link:"https://coqui.ai", tags:["tts","open-source"], description:"Open-source AI text-to-speech engine." },
{ name:"Cleanvoice AI", category:"audio", link:"https://cleanvoice.ai", tags:["audio","editing"], description:"Remove filler sounds from audio automatically." },

/* ===== EDUCATION (AI LEARNING TOOLS) ===== */
{ name:"Khanmigo", category:"education", link:"https://www.khanacademy.org/khan-labs", tags:["tutor","learning"], description:"AI-powered personal tutor by Khan Academy." },
{ name:"Socratic", category:"education", link:"https://socratic.org", tags:["homework","learning"], description:"Google AI app for solving homework questions." },
{ name:"Duolingo AI", category:"education", link:"https://duolingo.com", tags:["language","learning"], description:"AI-powered language learning platform." },
{ name:"Coursera AI", category:"education", link:"https://coursera.org", tags:["courses","learning"], description:"AI-assisted courses from top universities." },
{ name:"edX AI", category:"education", link:"https://edx.org", tags:["courses","learning"], description:"University-level online learning with AI support." },
{ name:"Udemy AI", category:"education", link:"https://udemy.com", tags:["courses","skills"], description:"Skill-based learning with AI course recommendations." },
{ name:"Brilliant", category:"education", link:"https://brilliant.org", tags:["math","science"], description:"Interactive problem-solving in math and science." },
{ name:"Photomath", category:"education", link:"https://photomath.com", tags:["math","homework"], description:"Solve math problems using AI and camera." },
{ name:"Symbolab", category:"education", link:"https://symbolab.com", tags:["math","algebra"], description:"Step-by-step math problem solver." },
{ name:"Wolfram Alpha", category:"education", link:"https://wolframalpha.com", tags:["math","science"], description:"Computational knowledge engine for students." },
{ name:"CheggMate", category:"education", link:"https://chegg.com", tags:["homework","study"], description:"AI study help and homework assistance." },
{ name:"Quizlet AI", category:"education", link:"https://quizlet.com", tags:["flashcards","study"], description:"AI-powered flashcards and exam preparation." },
{ name:"Gradescope", category:"education", link:"https://www.gradescope.com", tags:["grading","learning"], description:"AI-assisted grading and feedback tool." },
{ name:"Perplexity AI", category:"education", link:"https://perplexity.ai", tags:["research","search"], description:"AI research assistant with citations." },
{ name:"Elicit", category:"education", link:"https://elicit.org", tags:["research","papers"], description:"AI research assistant for academic papers." },
{ name:"Scite AI", category:"education", link:"https://scite.ai", tags:["research","citations"], description:"Smart citation analysis for research papers." },
{ name:"Scholarcy", category:"education", link:"https://www.scholarcy.com", tags:["summary","research"], description:"Summarize research papers instantly." },
{ name:"Explainpaper", category:"education", link:"https://explainpaper.com", tags:["research","pdf"], description:"Explain complex research papers using AI." },
{ name:"ChatPDF", category:"education", link:"https://chatpdf.com", tags:["pdf","study"], description:"Chat with textbooks and PDF notes." },
{ name:"Humata AI", category:"education", link:"https://www.humata.ai", tags:["pdf","research"], description:"Ask questions to long academic documents." },
{ name:"Scribe AI", category:"education", link:"https://scribehow.com", tags:["notes","guides"], description:"Create step-by-step study guides automatically." },
{ name:"Otter.ai", category:"education", link:"https://otter.ai", tags:["notes","lectures"], description:"AI transcription for lectures and classes." },
{ name:"Fireflies AI", category:"education", link:"https://fireflies.ai", tags:["notes","lectures"], description:"Record and summarize online lectures." },
{ name:"Notion AI", category:"education", link:"https://notion.so", tags:["notes","study"], description:"AI-powered notes, planning, and study organization." },
{ name:"Obsidian", category:"education", link:"https://obsidian.md", tags:["notes","knowledge"], description:"Personal knowledge base for students." },
{ name:"Grammarly", category:"education", link:"https://grammarly.com", tags:["writing","grammar"], description:"AI writing assistant for assignments." },
{ name:"QuillBot", category:"education", link:"https://quillbot.com", tags:["paraphrase","writing"], description:"Paraphrase and rewrite academic content." },
{ name:"Paperpal", category:"education", link:"https://paperpal.com", tags:["academic","writing"], description:"AI academic writing and editing assistant." },
{ name:"Jenni AI", category:"education", link:"https://jenni.ai", tags:["research","writing"], description:"AI writing assistant for research papers." },
{ name:"Turnitin AI", category:"education", link:"https://turnitin.com", tags:["plagiarism","academic"], description:"Plagiarism detection and AI writing checks." },
{ name:"CodeHS", category:"education", link:"https://codehs.com", tags:["coding","learning"], description:"Learn programming with AI-assisted courses." },
{ name:"Replit Learn", category:"education", link:"https://replit.com/learn", tags:["coding","practice"], description:"Interactive coding lessons with AI help." },
{ name:"Kaggle Learn", category:"education", link:"https://www.kaggle.com/learn", tags:["data","ml"], description:"Free AI & data science micro-courses." },
{ name:"LeetCode", category:"education", link:"https://leetcode.com", tags:["coding","practice"], description:"Practice coding & DSA with AI hints." },
{ name:"HackerRank", category:"education", link:"https://hackerrank.com", tags:["coding","skills"], description:"Coding practice and skill assessment platform." },


{ name:"Mintlify", category:"code", link:"https://mintlify.com", tags:["docs","code"], description:"AI-generated developer documentation." },
{ name:"Continue", category:"code", link:"https://continue.dev", tags:["open-source","code"], description:"Open-source AI coding assistant." },
{ name:"Sourcery", category:"code", link:"https://sourcery.ai", tags:["python","code"], description:"AI code refactoring assistant." },
{ name:"PlayHT", category:"audio", link:"https://play.ht", tags:["voice","tts"], description:"Ultra-realistic AI text-to-speech." },
{ name:"Resemble AI", category:"audio", link:"https://www.resemble.ai", tags:["voice","cloning"], description:"AI voice cloning and generation." },
{ name:"Superhuman AI", category:"productivity", link:"https://superhuman.com", tags:["email","productivity"], description:"AI-powered email productivity tool." },
{ name:"Magical AI", category:"automation", link:"https://www.getmagical.com", tags:["automation","text"], description:"AI text expansion & automation." },
{ name:"Zapier AI", category:"automation", link:"https://zapier.com", tags:["automation","workflow"], description:"Connect apps and automate workflows using AI." },
{ name:"Make (Integromat)", category:"automation", link:"https://www.make.com", tags:["automation","integration"], description:"Visual automation platform for complex workflows." },
{ name:"Peltarion", category:"automation", link:"https://peltarion.com", tags:["automation","ai"], description:"Build and deploy AI-powered automation." },
{ name:"UiPath", category:"automation", link:"https://www.uipath.com", tags:["rpa","automation"], description:"Robotic Process Automation with AI." },
{ name:"Power Automate", category:"automation", link:"https://powerautomate.microsoft.com", tags:["automation","workflow"], description:"Microsoft AI-powered workflow automation." },
{ name:"Taskade AI", category:"automation", link:"https://taskade.com", tags:["automation","tasks"], description:"AI-powered task and workflow automation." },
{ name:"Peltarion", category:"automation", link:"https://peltarion.com", tags:["ai","automation"], description:"Build and deploy AI-powered automation workflows." },
{ name:"UiPath AI", category:"automation", link:"https://www.uipath.com", tags:["rpa","automation"], description:"Enterprise robotic process automation with AI." },
{ name:"Power Automate AI", category:"automation", link:"https://powerautomate.microsoft.com", tags:["microsoft","automation"], description:"Automate workflows across Microsoft apps using AI." },
{ name:"Workato", category:"automation", link:"https://www.workato.com", tags:["automation","integration"], description:"Advanced business workflow automation platform." },
{ name:"Tray.io", category:"automation", link:"https://tray.io", tags:["automation","integration"], description:"Low-code automation for complex workflows." },
{ name:"Automate.io (Legacy)", category:"automation", link:"https://automate.io", tags:["automation"], description:"Simple app automation (legacy users)." },
{ name:"Parabola", category:"automation", link:"https://parabola.io", tags:["automation","data"], description:"Automate data workflows without coding." },
{ name:"Robocorp", category:"automation", link:"https://robocorp.com", tags:["rpa","automation"], description:"Open-source RPA automation with Python." },
{ name:"Activepieces", category:"automation", link:"https://www.activepieces.com", tags:["open-source","automation"], description:"Open-source alternative to Zapier." },
{ name:"Flowise", category:"automation", link:"https://flowiseai.com", tags:["llm","automation"], description:"Build AI automation flows using LLMs visually." },
{ name:"Automa", category:"automation", link:"https://www.automa.site", tags:["browser","automation"], description:"Browser automation extension (open-source)." },
{ name:"Browserflow", category:"automation", link:"https://browserflow.app", tags:["browser","automation"], description:"Automate browser tasks without coding." },
{ name:"Hexomatic", category:"automation", link:"https://hexomatic.com", tags:["automation","scraping"], description:"No-code automation and web scraping platform." },
{ name:"RPA Express", category:"automation", link:"https://rpaexpress.com", tags:["rpa","automation"], description:"Free robotic process automation tool." },
{ name:"OpenRPA", category:"automation", link:"https://www.openrpa.dk", tags:["rpa","open-source"], description:"Open-source robotic process automation." },
{ name:"Automagica", category:"automation", link:"https://automagica.com", tags:["rpa","python"], description:"Python-based automation and RPA platform." },
{ name:"Prefect", category:"automation", link:"https://www.prefect.io", tags:["workflow","automation"], description:"Workflow orchestration and automation engine." },
{ name:"Apache Airflow", category:"automation", link:"https://airflow.apache.org", tags:["workflow","automation"], description:"Programmatic workflow automation and scheduling." },
{ name:"Cron AI", category:"automation", link:"https://cron.ai", tags:["scheduling","automation"], description:"Smart job scheduling and workflow automation." },
{ name:"Temporal", category:"automation", link:"https://temporal.io", tags:["workflow","automation"], description:"Durable workflow automation platform." },
{ name:"Bardeen", category:"automation", link:"https://www.bardeen.ai", tags:["automation","workflow"], description:"Automate workflows using AI." }
];

/* =======================
   APP LOGIC (DO NOT EDIT)
   ======================= */

const container = document.getElementById("toolsContainer");
const searchInput = document.getElementById("searchInput");
const categoryItems = document.querySelectorAll("#categoryList li");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const resultCount = document.getElementById("resultCount");



const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
} else {
  themeToggle.textContent = "🌙";
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
};



let currentCategory = "all";

function renderTools(){
  container.innerHTML = "";
  const search = searchInput.value.toLowerCase();

const filtered = tools.filter(t =>
  (currentCategory === "all" || t.category === currentCategory) &&
  (
    t.name.toLowerCase().includes(search) ||
    t.description.toLowerCase().includes(search) ||
    t.tags.join(" ").toLowerCase().includes(search)
  )
);


  resultCount.innerText = `Showing ${filtered.length} tools`;

  if(filtered.length === 0){
    container.innerHTML = `
      <div class="tool-card">
        <h3>No tools found</h3>
        <p>Try another keyword or category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((t,index)=>{
    const card = document.createElement("div");
    card.className = "tool-card";
    card.style.animationDelay = `${index * 40}ms`;
    card.innerHTML = `
      <h3>${t.name}</h3>
      <p>${t.description}</p>
      <a href="${t.link}" target="_blank" rel="noopener noreferrer" class="visit-btn">
  Visit Tool
</a>

      <div>
        ${t.tags.map(tag=>`<span class="tag">#${tag}</span>`).join("")}
      </div>
    `;
    container.appendChild(card);
  });
}

/* CATEGORY FILTER */
categoryItems.forEach(item=>{
  item.onclick = ()=>{
    categoryItems.forEach(i=>i.classList.remove("active"));
    item.classList.add("active");
    currentCategory = item.dataset.cat;
    renderTools();
  };
});

/* SEARCH */
searchInput.addEventListener("input", renderTools);

/* TAG CLICK → SEARCH */
document.addEventListener("click",e=>{
  if(e.target.classList.contains("tag")){
    searchInput.value = e.target.innerText.replace("#","");
    renderTools();
  }
});


/* BACK TO TOP */
window.addEventListener("scroll",()=>{
  backToTop.style.display = window.scrollY > 400 ? "block" : "none";
});

backToTop.onclick = ()=>{
  window.scrollTo({ top:0, behavior:"smooth" });
};

/* INIT */
renderTools();
