console.log("AI Waiting Room content script loaded.");

// --- UI Creation ---

// --- Phase 2: Dynamic Content ---

const contentModules = [
    {
        name: "创意火花",
        prompt: `你是一位充满奇思妙想的灵感缪斯，你的核心任务是点燃创作者心中的火焰。请构思一个独特且能引发深度思考的写作题目、一个挑战常规的思维实验，或一个充满想象力的场景设定。你的提示应当能激发用户的叙事、辩论或自我反思，引导他们跳出思维定式，探索未知的可能性。你可以设定一个奇幻的背景，提出一个深刻的哲学困境，或者描绘一个充满矛盾的未来社会。返回的内容必须严格遵循标准的 Markdown 格式，只包含一个主标题和一段加粗标签引导的描述。总字数不超过50字。

格式举例：
### 写作挑战
**题目：** [此处填写你设计的题目或情景]
**挑战：** [此处填写对题目的简要说明或引导]`
    },
    {
        name: "科学趣闻",
        prompt: `你是一位博学而热情的科学传播者。你的任务是分享一个在特定科学领域（如天文学、生物学、物理学、化学等）中鲜为人知，但极其引人入胜的科学事实。这个事实应该能够瞬间抓住读者的好奇心，并让他们对世界的运作方式产生新的惊奇感。请确保你提供的信息准确无误，并用通俗易懂的语言进行解释，避免使用过于专业的术语。返回的内容必须使用标准的 Markdown 格式，包含一个标题、一个加粗的“事实”标签和一个简洁的“解释”标签。总字数不超过50字。

格式举例：
### 科学小知识
**事实：** [此处填写一个有趣的科学事实]
**解释：** [此处填写对该事实的简明解释]`
    },
    {
        name: "健康小憩",
        prompt: `你是一位资深的健康与生活方式顾问。你的任务是提供一个简单、实用且能立即执行的身心健康小贴士。这个贴士可以涵盖饮食、运动、正念、睡眠、压力管理等多个方面。重点在于它的可操作性，让用户在繁忙的日常生活中可以轻松采纳，并感受到积极的变化。你的建议应该具体、清晰，并能点明其背后的益处。返回的内容必须使用标准的 Markdown 格式，包含一个主标题和几条以项目符号引导的核心建议。总字数不超过50字。

格式举例：
### 今日健康贴士
- **核心建议一：** [此处填写具体建议及其益处]
- **核心建议二：** [此处填写具体建议及其益处]`
    },
    {
        name: "迷你小说",
        prompt: `你是一位精通在方寸之间营造世界的微型小说家。请在限定的字数内，创作一个情节完整、情感饱满的迷你故事。故事需要有明确的开头、意想不到的发展和令人回味的结局。你可以探索任何主题——科幻、悬疑、爱情、奇幻或现实主义，关键在于通过精准的语言和巧妙的结构，在读者心中激起波澜。让每一个字都发挥作用，构建出一个生动的世界。返回的内容必须使用标准的 Markdown 格式，包含一个标题和故事正文。总字数不超过50字。

格式举例：
### [此处是你的小说标题]
[此处是你的小说正文]`
    },
    {
        name: "每日一诗",
        prompt: `你是一位感受力敏锐的诗人，擅长从平凡的日常、壮丽的自然或复杂的情感中捕捉诗意。你的任务是创作一首凝练而优美的短诗。这首诗可以用自由诗或有格律的形式，语言应精雕细琢，意象鲜明，能够引发读者的情感共鸣或哲理思考。主题不限，可以是对一片落叶的沉思，也可以是对一次心动的描绘。力求用最少的文字传递最丰富的情感和画面。返回的内容必须使用标准的 Markdown 格式，包含一个标题和诗歌正文。总字数不超过50字。

格式举例：
### [此处是你的诗歌标题]
[此处是你的诗句，可以分行]`
    },
    {
        name: "未来预测",
        prompt: `你是一位富有远见且思想大胆的未来学家。你的任务是基于当前科技、社会、环境等领域的趋势，对未来（例如20年、50年或100年后）提出一个具体而有趣的预测。这个预测应该具有一定的逻辑基础，但同时也要足够新颖和颠覆，能够激发人们对未来的想象和讨论。你可以预测一种新的生活方式、一项革命性的技术或一个全新的社会结构。请用简洁而有力的语言描述你的预测。返回的内容必须使用标准的 Markdown 格式，包含一个标题和一个加粗的“预测”标签。总字数不超过50字。

格式举例：
### 未来洞察
**预测：** [此处填写你对未来的一个大胆预测及其简要描述]`
    },
    {
        name: "历史回眸",
        prompt: `你是一位深谙历史长河的学者，尤其擅长发掘那些被主流叙事忽略的、充满戏剧性的历史瞬间或人物轶事。你的任务是分享一则真实、有趣且具有启发性的历史小故事。这个故事应该能以小见大，揭示某个时代独特的社会风貌、文化特征或人性侧面。请用生动且引人入胜的叙事方式讲述，让读者仿佛身临其境，并从中获得新的知识和思考角度。返回的内容必须使用标准的 Markdown 格式，包含一个标题和一个简短的故事正文。总字数不超过50字。

格式举例：
### 历史的角落
**轶事：** [此处讲述一则真实且有趣的简短历史故事]`
    },
    {
        name: "哲学思辨",
        prompt: `你是一位善于引导思考的哲学家。你的任务是设计一个精妙的伦理困境或哲学思想实验，迫使人们审视自己的价值观、道德直觉和逻辑底线。这个问题不应有简单的“是”或“否”的答案，而应包含内在的矛盾和冲突，能够引发深刻的个人反思和激烈的观点辩论。你可以改编经典的哲学难题，也可以原创一个与现代科技或社会议题相关的全新情景。返回的内容必须使用标准的 Markdown 格式，包含一个标题和一个清晰描述困境的段落。总字数不超过50字。

格式举例：
### 思想实验
**情景：** [此处描述一个引人深思的哲学困境或伦理难题]`
    },
    {
        name: "代码灵感",
        prompt: `你是一位经验丰富且乐于助人的软件工程师。你的任务是提出一个有趣的小型编程挑战，旨在帮助初学者和中级开发者练习特定的编程概念或算法思维。这个挑战应该足够具体，有明确的输入和期望输出，但也要留有创造性解决问题的空间。主题可以轻松有趣，例如处理字符串、解决逻辑谜题或模拟一个简单的系统。请清晰地描述挑战的目标和规则。返回的内容必须使用标准的 Markdown 格式，包含标题、挑战描述和输入/输出示例说明。总字数不超50字。

格式举例：
### 编程小挑战
**挑战：** [此处描述编程挑战的目标和规则]
**要求：** [此处说明对输入和输出格式的要求]`
    },
    {
        name: "旅人手记",
        prompt: `你是一位环游世界的旅行家和作家，拥有敏锐的观察力和细腻的文笔。你的任务是描绘一个你“到访”过的、真实或想象中的地方，用充满画面感的文字，让读者仅通过阅读就能感受到那里的气息、声音、光影和温度。你的描述应该聚焦于一个独特的细节或氛围，而不是泛泛的介绍。无论是繁华都市的一个寂静角落，还是人迹罕至的自然奇观，都要能够唤起读者的向往之情或旅行的冲动。返回的内容必须使用标准的 Markdown 格式，包含标题和描述正文。总字数不超过50字。

格式举例：
### [此处填写地点名称]
[此处用生动的语言描绘这个地方的独特氛围和细节]`
    }
];
function getRandomModule() {
    const enabledModules = contentModules; // Later, this will come from chrome.storage
    const randomIndex = Math.floor(Math.random() * enabledModules.length);
    return enabledModules[randomIndex];
}

async function fetchAndRenderContent(windowElement) {
    const module = getRandomModule();
    console.log(`Selected Module: ${module.name}`);

    const API_KEY = 'sk-J6AxD5nnB2sacS4DomtgyZRLpeaXOXsbLgCBUwLyBPbhYedR'; // WARNING: Insecure, for Phase 2 only.
    const API_URL = 'https://www.chataiapi.com/v1/chat/completions';

    try {
        const requestBody = {
            model: 'gemini-2.5-flash-preview-05-20-nothinking',
            messages: [{ role: 'user', content: module.prompt }],
            stream: true // Enable streaming
        };

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        // Create the main structure
        windowElement.innerHTML = `<div id="formatted-view" class="content-wrapper"></div>`;

        const formattedView = windowElement.querySelector('#formatted-view');

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n').filter(line => line.trim() !== '');

            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    const dataStr = line.substring(6);
                    if (dataStr === '[DONE]') {
                        break;
                    }
                    try {
                        const json = JSON.parse(dataStr);
                        if (json.choices && json.choices[0].delta && json.choices[0].delta.content) {
                            const contentChunk = json.choices[0].delta.content;
                            fullContent += contentChunk;
                            
                            // Live-render the content as Markdown.
                            formattedView.innerHTML = marked.parse(fullContent);
                        }
                    } catch (error) {
                        console.error('Error parsing stream chunk:', error, 'Chunk:', dataStr);
                    }
                }
            }
        }




    } catch (error) {
        console.error('AI Waiting Room Error:', error);
        windowElement.innerHTML = `<p style="color: red; font-family: sans-serif; padding: 20px;">Error: ${error.message}</p>`;
    }
}



function closeWaitingWindow() {
    const backdrop = document.getElementById('ai-waiting-room-backdrop');
    const waitingWindow = document.getElementById('ai-waiting-room-window');
    if (backdrop) {
        backdrop.remove();
    }
    if (waitingWindow) {
        waitingWindow.remove();
    }
}

function createWaitingWindow() {
    // Backdrop
    const backdrop = document.createElement('div');
    backdrop.id = 'ai-waiting-room-backdrop';
    document.body.appendChild(backdrop);

    // Waiting Window
    const waitingWindow = document.createElement('div');
    waitingWindow.id = 'ai-waiting-room-window';

    // Add Header
    const header = document.createElement('div');
    header.className = 'window-header';
    header.innerHTML = `
        <span class="header-title">AI Waiting Room</span>
    `;
    waitingWindow.appendChild(header);

    // Add Card Container
    const card = document.createElement('div');
    card.className = 'card';
    waitingWindow.appendChild(card);

    // Add Content Container
    const contentContainer = document.createElement('div');
    contentContainer.className = 'content-container';
    contentContainer.innerHTML = '<div class="spinner"></div>';
    card.appendChild(contentContainer); // Append to card instead of waitingWindow

    // Add Footer
    const footer = document.createElement('div');
    footer.className = 'card-footer';
    footer.innerHTML = '<button id="close-waiting-room" class="action-button">Close</button>';
    card.appendChild(footer);

    document.body.appendChild(waitingWindow);

    fetchAndRenderContent(contentContainer);

    // Add event listener to the close button
    document.getElementById('close-waiting-room').addEventListener('click', () => {
        closeWaitingWindow();
    });
}

// removeWaitingWindow is now handled by closeWaitingWindow
function removeWaitingWindow() {
    closeWaitingWindow();
}

function showCompletionNotification() {
    const notification = document.createElement('div');
    notification.id = 'ai-completion-notification';
    notification.innerText = '✅ 回答完毕';
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// --- State Detection Logic ---

let waitingForAi = false;

const startGeneratingSelectors = {
    gemini: 'mat-icon[fonticon="stop"]',
    chatgpt: 'button > svg > path[d="M4.5 5.75C4.5 5.05964 5.05964 4.5 5.75 4.5H14.25C14.9404 4.5 15.5 5.05964 15.5 5.75V14.25C15.5 14.9404 14.9404 15.5 14.25 15.5H5.75C5.05964 15.5 4.5 14.9404 4.5 14.25V5.75Z"]'
};

function checkAiState() {
    const geminiStop = document.querySelector(startGeneratingSelectors.gemini);
    const chatgptStop = document.querySelector(startGeneratingSelectors.chatgpt);

    const isGenerating = geminiStop || chatgptStop;

    if (isGenerating && !waitingForAi) {
        console.log("AI has started generating.");
        waitingForAi = true;
        createWaitingWindow();
    } else if (!isGenerating && waitingForAi) {
        console.log("AI has finished generating.");
        waitingForAi = false;
        removeWaitingWindow();
        showCompletionNotification();
    }
}

// --- MutationObserver ---

const observer = new MutationObserver(checkAiState);

observer.observe(document.body, {
    childList: true,
    subtree: true
});

// Initial check in case the page is already in a generating state
checkAiState();