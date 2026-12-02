const mainLang = {
    zh: {
        ml1: '首页',
        ml2: '杂谈',
        ml3: '技术',
        ml4: '心情惬意,来杯Java吧',
        ml5: '关于vprint'
    },
    en:{
        ml1: 'Main',
        ml2: 'RT',
        ml3: 'TT',
        ml4: "Mood's mellow, time for some Java.​ ",
        ml5: 'About vprint'
    }
}

const mainPage = {
    zh: {
        m1: '欢迎来到" vprint "',
        m2: '普通验证码看腻了?来试试定积分验证码.',
        m3: 'Nexus-一个个性化校园二手交易平台.',
        c1: 'Nexus-校园二手交易平台',
        c2: 'vprintTerminal-simple trminal',
        c3: 'vprint-个性化的个人博客',
        c4: 'Java-生成一个简单的定积分',
        c5: 'Js+Java轮询实时通信的实现',
        c6: 'JavaScript-实现一个简单的数字时钟'
    },
    en: {
        m1: 'Welcome to " vprint "',
        m2: 'Is the regular CAPTCHA getting old? Try the Definite Integral CAPTCHA.',
        m3: 'Nexus — A personalized campus second-hand marketplace.',
        c1: 'Nexus - Campus Second-Hand Trading Platform',
        c2: 'vprintTerminal - a fake terminal',
        c3: 'vprint - a personal blog',
        c4: 'Java - generating a simple definite integral',
        c5: 'Js+Java - real-time chat by polling',
        c6: 'JavaScript - a simple digital clock'
    }
}

const techPage = {
    zh: {
        t1h: 'Nexus-校园二手交易平台',
        t1p: '我的曾经的毕业设计,题目是《校园物品二手交易系统》。基于 SpringBoot 与 MyBatis 的轻量化校园二手交易平台',
        t2h: '简单数字时钟的实现',
        t2p: '基于JavaScript+CSS的简单数字时钟的实现',
        t3h: 'Java-生成一个简单的定积分验证码',
        t3p: '验证码不生成图片、也不比对字符,而是出一道定积分让人算结果。答案只存在服务端的 Session 里,前端拿到的只有题目',
        t4h: 'Js+Java轮询实时通信的实现',
        t4p: 'Nexus 里"买前聊一聊"那个聊天功能。后端从来不主动往前端推东西,就是浏览器每 5 秒问一句"有新消息吗",后端回一个 true 或者 false',
        t5h: 'print-个性化的个人博客',
        t5p: '这个站的做法是只有一个入口页面 index.html,里面分左右两块:左边是导航,右边是一个 iframe。',
        t6h: 'vterminal-simple terminal',
        t6p: '一个做在网页里的"终端",长得像命令行:中间一块发虚的输入框,输出是绿色的字。但它不是真的终端,后端没有执行过任何系统命令'
    },
    en: {
        t1h: 'Nexus - a campus second-hand trading platform',
        t1p: 'My graduation project, officially "Campus Second-hand Trading System": a lightweight campus resale platform built on SpringBoot and MyBatis',
        t2h: 'A simple digital clock',
        t2p: 'A simple digital clock made with JavaScript and CSS',
        t3h: 'Java - a definite-integral captcha',
        t3p: 'No image, no character matching: it gives you a definite integral to solve. Only the question reaches the browser, the answer stays in the server Session',
        t4h: 'Js+Java - real-time chat by polling',
        t4p: 'The "ask before buying" chat in Nexus. The backend never pushes anything - the browser just asks every 5 seconds whether there is a new message, and gets back true or false',
        t5h: 'vprint - a personal blog',
        t5p: 'The whole site has a single entry page, index.html, split in two: navigation on the left, an iframe on the right',
        t6h: 'vterminal - a simple terminal',
        t6p: 'A "terminal" inside a web page: it looks like a command line, with a blurred input box and green output. But it is not a real terminal - the backend never ran a single system command'
    }
}

const talkPage = {
    zh: {
        t1h: '我写的第一段能跑的程序',
        t1p: '是 Java,一个从键盘读两个整数然后加起来打印出来的小程序。当时完全不理解什么叫类、什么叫静态方法',
        t2h: '抄代码这件事',
        t2p: '我抄过,而且抄得很顺。但抄和抄不一样:同样是复制粘贴,有人抄完只是让它跑起来了,有人抄完知道那段为什么必须在那儿',
        t3h: '命名这件小事',
        t3p: '从 a、b、temp1、sum2 到 selectWaterFailPro。名字是会腐坏的,一开始取得再好,后面只会往上叠形容词',
        t4h: '我对注释的态度是怎么变的',
        t4p: '从每行都翻译一遍,到一行都不写,到现在只写三种:为什么、坑、临时决定',
        t5h: '为什么这个站是黑底白字',
        t5p: '没有什么高级的理由,就是关灯之后看自己写的东西,白底刺得眼睛疼。试了几种颜色,最后停在 rgb(30, 30, 30)',
        t6h: '再改一行就睡',
        t6p: '这句假话我大概说过三百次。夜里两点,本来只想把卡片的圆角改小一点,抬头四点二十'
    },
    en: {
        t1h: 'The first program I ever got to run',
        t1p: 'It was Java: read two integers from the keyboard, add them, print the result. I had no idea what a class or a static method was back then',
        t2h: 'On copying code',
        t2p: 'I have copied plenty of it. But there are two kinds of copying: paste it and get it running, or paste it and understand why that line has to be there',
        t3h: 'Naming things',
        t3p: 'From a, b, temp1, sum2 to selectWaterFailPro. Names rot: however good the first one was, all you ever add afterwards are adjectives',
        t4h: 'How my opinion of comments changed',
        t4p: 'From translating every single line, to writing none at all, to writing only three kinds now: why, the trap, and the temporary decision',
        t5h: 'Why this site is white on black',
        t5p: 'No deep reason. I read my own pages with the lights off and white hurt my eyes. I tried a few greys and settled on rgb(30, 30, 30)',
        t6h: 'One more line and I sleep',
        t6p: 'I have told that lie about three hundred times. Two in the morning, I only wanted rounder corners on a card. I looked up at 4:20'
    }
}

const aboutPage = {
    zh: {
        a0: '关于vprint',
        a1h: 'vprint的来源',
        a1p: 'v即网站的作者veergdor,print意为“打印”、“出版”、“刊登”,所以名为vprint很合适,意为veergdor\'s 博客',
        a2h: 'vprint是什么',
        a2p: 'vprint是一个个人博客网站,也可以说是veergdor的作品收集处。这里放我做过的东西、学过的知识、还有一些不成体系的杂想。现在技术栏有六篇,杂谈栏有六篇,壳和四个列表页上所有写死的字都有中文和英文两套。它一开始不是为了给很多人看而做的,但既然做了,那就尽量让它有点内容,而不是空着。',
        a3h: '页面是怎么组织的',
        a3p: '整个站是左右两栏:左边是导航,首页、杂谈、技术,下面还有一个关于vprint;右边是一大块正文区。点导航的时候页面不会重新加载,只是用editPage()把右边那个iframe的src换成对应的html文件,所以切换很快,也不会白一下屏。这段逻辑在js/index.js里面,四个列表页是main.html、community.html、thecenology.html、about.html;十二篇正文放在page/下面,技术类的在page/thecenology/,杂谈类的在page/community/。',
        a4h: '用到的技术',
        a4p: '只有HTML、CSS和JavaScript,没有后端,也没有数据库,所以整个站是可以直接当静态文件打开的,双击index.html就能看。样式分两份:css/bootstrap-like.css是我自己写的一份接近bootstrap的公共库,像d-flex、mt-1、ml-2这类工具类都来自那里;css/index.css是这个站自己的样式。lib里那份vue v3.5.43这次真用上了,不过不是拿它渲染文章列表,是做文案切换,页面结构还是手写的。',
        a11h: '中英文是怎么切的',
        a11p: '文案全收在js/mainLang.js里,一个页面一份字典,字典下面再分zh和en两块:mainLang管壳上那五个词,mainPage管首页,techPage管技术列表,talkPage管杂谈,aboutPage就是这个页面。点左下角那个图标,lang在zh和en之间翻一次,然后把iframe的src重设成原来的地址加上?lang=en;列表页自己从URLSearchParams里把参数读出来,再挂一个只管显示文案的Vue实例。之所以塞进地址里,是因为我是直接双击html打开看的,那种情况下父页面读不到iframe里的文档。缺点是十二篇正文还没翻,英文状态下点进文章看到的还是中文。',
        a5h: '界面为什么是深色的',
        a5p: '底色用的是接近黑色的深灰rgb(30,30,30),文字全是白色,卡片和分隔靠半透明的白加一条横线来做。这么做的原因很简单:深色安静,不会跟内容抢注意力,而且我平时就一直用深色。左上角是vprint的logo,首页中间那句“心情惬意,来杯Java吧”是一个字一个字打出来的,旁边配了个咖啡杯子;左下角那个转圈的图标现在管的是中英文切换,本来想留给主题切换,后来先做了翻译。',
        a6h: '首页那六张卡片',
        a6p: '六张卡片分两排。第一排是三个项目:Nexus-校园二手交易平台,我以前的毕业设计;vprintTerminal,一个做在网页里的假终端;还有vprint,就是这个站自己,算是自己写自己。第二排是三个小功能:定积分验证码、轮询聊天、数字时钟。六张都已经接上了详情页,不再是空链接,卡片宽窄靠fix1、fix2这种类名一张一张按出来的,属于还没想好怎么写的部分。',
        a7h: '杂谈和技术有什么区别',
        a7p: '杂谈放不成体系的东西:日常、想法、吐槽、看过的东西,想到什么写什么。技术放有结论的东西:一个功能是怎么实现的、一个坑是怎么爬出来的,至少让别人看完了能照着做。简单说,杂谈是我写给自己看的,技术是我打算让别人看懂的。',
        a8h: '为什么做这个网站',
        a8p: '直接原因是这是一个期末项目,要交。但更重要的原因是我想要一个自己的地方:不用受平台的排版和审核约束,能把自己写的代码和写的文字放在同一处,过半年再翻回去,还能看懂当时自己在想什么。做网站这件事本身也算是在学前端,写完之后我至少清楚了一个页面从布局到跳转是怎么来的。',
        a9h: '现在还不完整的地方',
        a9p: '这个网站不是一次性做完的,所以还有不少将就:十二篇正文只有中文,英文点进去就露馅;读到正文的时候点语言切换,iframe会被拉回列表页;没有路由,刷新一下既回到首页也回到中文;main.html和thecenology.html的内容比可见高度还高,窗口矮一点最后一排就看不全;卡片里的图没管object-fit,比例不一样会被拉变形;首页那张横幅直接写死1100px宽,手机上必然超屏。这些我打算一边学一边换掉,不太完美的部分就当作进度留在上面。',
        a10h: '关于作者',
        a10p: '我是veergdor,这个网站的作者,也是唯一的维护者。会一点Java,最近在学前端和写页面。如果你在这里看到了有用的东西,那挺好的;要是发现有写错的地方,也欢迎告诉我。'
    },
    en: {
        a0: 'About vprint',
        a1h: 'Where the name comes from',
        a1p: 'The v is veergdor, who writes this site; print means to print, to publish, to put something up on record. So vprint fits - it is veergdor\'s blog',
        a2h: 'What vprint is',
        a2p: 'vprint is a personal blog, or rather a place where veergdor keeps his work. It holds things I built, things I learned, and a pile of half-formed thoughts. There are six articles under Tech and six under Talks now, and every fixed word on the shell and the four list pages exists in both Chinese and English. It was never made to be read by many people, but since it exists, it should have something in it rather than be empty',
        a3h: 'How the pages are arranged',
        a3p: 'The site is two columns: navigation on the left - Main, Talks, Tech, and About below - and one large reading area on the right. Clicking the nav does not reload the page; editPage() only swaps the src of the iframe on the right, so switching is fast and nothing flashes white. That logic lives in js/index.js, and the four list pages are main.html, community.html, thecenology.html and about.html. The twelve articles themselves sit under page/: the technical ones in page/thecenology/, the ramblings in page/community/',
        a4h: 'The technology behind it',
        a4p: 'Only HTML, CSS and JavaScript - no backend, no database, so the whole site opens as plain static files: double-click index.html and it runs. The styles are split in two: css/bootstrap-like.css is my own near-bootstrap utility set (d-flex, mt-1, ml-2 and friends come from there) and css/index.css holds this site\'s own rules. The vue v3.5.43 in lib finally gets used, but not to render article lists - only to swap the wording. The page structure is still written by hand',
        a11h: 'How the language switching works',
        a11p: 'All the wording lives in js/mainLang.js: one dictionary per page, and each dictionary split into zh and en. mainLang covers the five words on the shell, mainPage the home page, techPage the tech list, talkPage the talks list, aboutPage this page you are reading. Clicking the icon in the bottom left flips a ref between zh and en, then resets the iframe src to the same address with ?lang=en appended; each list page reads that parameter back out of URLSearchParams and mounts its own little Vue instance that only renders text. The parameter goes in the address because I open this site by double-clicking the html, and in that case the parent page cannot reach into the iframe document. The catch is that the twelve articles are not translated yet - switch to English, open an article, and it is still Chinese',
        a5h: 'Why the interface is dark',
        a5p: 'The background is a near-black grey, rgb(30,30,30), the text is all white, and cards and separators are made from translucent white plus one horizontal line. The reason is simple: dark is quiet, it does not compete with the content, and I use dark mode anyway. Top left is the vprint logo; the sentence in the middle of the home page, "Mood\'s mellow, time for some Java.", is typed out one character at a time next to a coffee cup. The spinning icon in the bottom left now switches language - it was meant for theme switching, but translation came first',
        a6h: 'The six cards on the home page',
        a6p: 'Six cards in two rows. The first row is three projects: Nexus, a campus second-hand trading platform, which was my graduation project; vprintTerminal, a fake terminal inside a web page; and vprint itself, this site, writing about itself. The second row is three smaller things: the definite-integral captcha, the polling chat, and the digital clock. All six now lead somewhere, none is an empty link any more - but their widths are still forced one by one with class names like fix1 and fix2, which is the part I have not figured out how to do properly',
        a7h: 'Talks versus Tech',
        a7p: 'Talks holds whatever is not systematic: daily life, thoughts, complaints, things I watched - whatever comes to mind. Tech holds things with a conclusion: how a feature got built, how I climbed out of a hole, so that someone can follow it step by step. Talks is what I write for myself; Tech is what I intend for other people to understand',
        a8h: 'Why build this site',
        a8p: 'The direct reason is that it is a final project and it has to be handed in. The better reason is that I wanted a place of my own: no platform deciding the layout or the rules, code and writing in the same spot, and in half a year I can still read what I was thinking. Making the site is itself the frontend course - afterwards I at least know how a page gets from a layout to a jump',
        a9h: 'What is still unfinished',
        a9p: 'This site was not built in one pass, so a lot of it is still a compromise: the twelve articles exist only in Chinese, so opening one in English mode gives you Chinese; switching language while reading an article throws you back to the list page; there is no routing, so a reload lands you both on the home page and back on Chinese; main.html and thecenology.html are taller than the visible area, so on a short window the last row is simply gone; the card images have no object-fit and get stretched when the aspect ratio differs; and the banner on the home page is hard-coded 1100px wide, which certainly overflows a phone. I plan to replace these as I learn, and leave the imperfect parts up as a record of progress',
        a10h: 'About the author',
        a10p: 'I am veergdor, the author and the only maintainer of this site. I know a little Java and I am currently learning frontend and how to write pages. If you find something useful here, good; if you find something wrong, tell me'
    }
}