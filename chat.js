// chat.js — Flood Companion AI (Mobile Chat Engine)

let chatContainer;
let chatInput;
let chatSendBtn;
let chipsContainer;

// ── Initialization ──────────────────────────────────────────────────────────
export function initMobileChat() {
    chatContainer = document.getElementById('chat-messages');
    chatInput = document.getElementById('chat-input');
    chatSendBtn = document.getElementById('chat-send');
    chipsContainer = document.getElementById('chat-chips-container');

    if (!chatContainer) return;

    chatContainer.innerHTML = ''; // Ensure clear on start

    // Greetings based on User Info
    const { name, role, address } = window.AppState;
    let greeting = `🙏 **Namaste ${name || ''}!** I am Flood Companion AI.\\n\\n`;

    if (role === 'Citizen') {
        greeting += `I see you are at **${address}**. I can help you find safe routes, shelters, and emergency numbers.`;
    } else if (role === 'NGO') {
        greeting += `Thank you for volunteering near **${address}**. I can provide updates on high-risk zones and rescue requests.`;
    } else if (role === 'Authorities') {
        greeting += `Officer Dashboard active for **${address}**. I can summarize regional risk data and critical alerts.`;
    } else {
        greeting += `I am here to assist with flood safety. How can I help you today?`;
    }

    addMessage(greeting, 'bot');
    renderQuickChips();

    // Event Listeners
    chatSendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
}

// ── Rendering Messages ──────────────────────────────────────────────────────
function addMessage(text, sender, isUrgent = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg msg-${sender}`;

    let bubbleClass = 'bubble';
    if (sender === 'bot' && isUrgent) msgDiv.classList.add('urgent');

    // Parse simple markdown (bold) and linebreaks
    let htmlText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\\n/g, '<br>');

    msgDiv.innerHTML = `<div class="${bubbleClass}">${htmlText}</div>`;
    chatContainer.appendChild(msgDiv);

    // Auto-scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showTyping() {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg msg-bot typing-indicator`;
    msgDiv.id = 'chat-typing-indicator';
    msgDiv.innerHTML = `<div class="bubble">...</div>`;
    chatContainer.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeTyping() {
    const el = document.getElementById('chat-typing-indicator');
    if (el) el.remove();
}

// ── User Input Handling ─────────────────────────────────────────────────────
function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatInput.value = '';

    showTyping();
    setTimeout(() => {
        removeTyping();
        const response = generateResponse(text);
        addMessage(response.text, 'bot', response.intent === 'urgent');
    }, Math.random() * 600 + 400); // 400-1000ms delay
}

// ── Quick Chips ─────────────────────────────────────────────────────────────
const CHIPS = [
    { label: "Am I safe?", text: "Is my current location safe?" },
    { label: "Water is rising", text: "Water is entering my house, what do I do?" },
    { label: "Find Shelter", text: "Where is the nearest relief camp?" },
    { label: "Emergency numbers", text: "I need SOS numbers for NDRF" },
    { label: "Evacuation Plan", text: "How do I evacuate safely?" }
];

function renderQuickChips() {
    chipsContainer.innerHTML = '';
    CHIPS.forEach(c => {
        const btn = document.createElement('button');
        btn.className = 'chip';
        btn.textContent = c.label;
        btn.onclick = () => {
            addMessage(c.text, 'user');
            showTyping();
            setTimeout(() => {
                removeTyping();
                const response = generateResponse(c.text);
                addMessage(response.text, 'bot', response.intent === 'urgent');
            }, 600);
        };
        chipsContainer.appendChild(btn);
    });
}

// ── Intent Engine ───────────────────────────────────────────────────────────
function detectIntent(msg) {
    const m = msg.toLowerCase();
    if (/scared|afraid|panic|terrif|help me|please help/.test(m)) return 'urgent';
    if (/water.*ris|enter.*hous|flood|knee deep/.test(m)) return 'rising_water';
    if (/evacuat|leave|escape|get out/.test(m)) return 'evacuation';
    if (/shelter|camp|stay|hotel|safe place/.test(m)) return 'shelter';
    if (/number|contact|police|ndrf|ambulance|call|sos/.test(m)) return 'contacts';
    if (/safe|risk|danger/.test(m)) return 'safety_check';
    if (/kit|bag|pack|suppl|take with me/.test(m)) return 'kit';
    return 'general';
}

const RESPONSES = {
    urgent: () => ({
        intent: 'urgent',
        text: `🚨 **Do not panic.** We are here to help.\\n\\nIf your life is in immediate danger, **TAP THE SOS BUTTON** below to call NDRF (1078) immediately.\\n\\nMove to the highest ground possible. Do not try to walk or swim through flowing water.`
    }),
    rising_water: () => ({
        intent: 'urgent',
        text: `⚠️ **Act quickly but calmly:**\\n1. Move immediately to a higher floor or the roof.\\n2. Turn off the main electricity and gas switches.\\n3. Take your emergency kit (phone, documents, meds).\\n4. **Do NOT walk through moving water** (even 6 inches can knock you down).`
    }),
    evacuation: () => ({
        intent: 'general',
        text: `🏃 **Safe Evacuation Rules:**\\n- Leave early before water gets too high.\\n- Unplug appliances and turn off mains.\\n- Use a stick to check depth and firm ground before stepping into water.\\n- Avoid bridges over fast-moving water.\\n\\nTap "Nearby Help" at the top to find shelters.`
    }),
    shelter: () => ({
        intent: 'general',
        text: `🏠 You can view all nearby shelters and hospitals by tapping the **"Nearby Help"** button at the top right of this screen. It will open a map showing safe zones around ${window.AppState.address || 'you'}.`
    }),
    contacts: () => ({
        intent: 'general',
        text: `📞 **Emergency Contacts (India):**\\n- **National Emergency:** 112\\n- **NDRF (Flood Rescue):** 1078\\n- **Disaster Control:** 1070\\n- **Ambulance:** 108\\n\\n*You can tap the red SOS button for quick dialing.*`
    }),
    safety_check: () => ({
        intent: 'general',
        text: `Based on your location (${window.AppState.address}), please stay vigilant. Avoid areas near major rivers or low-lying dips. If you receive an official alert, evacuate immediately. Do not wait.`
    }),
    kit: () => ({
        intent: 'general',
        text: `🎒 **Flood Emergency Kit basics:**\\n- Water & non-perishable food (3 days)\\n- Flashlight and extra batteries\\n- First aid kit and essential medicines\\n- Important documents in a waterproof bag\\n- Fully charged power bank\\n- Whistle to signal for help`
    }),
    general: () => ({
        intent: 'general',
        text: `💬 I can help you with flood safety, emergency contacts, evacuation plans, and finding nearby shelters.\\n\\nTry asking: "What should I pack?" or "Where is the nearest hospital?"`
    })
};

function generateResponse(userMessage) {
    const intent = detectIntent(userMessage);
    const handler = RESPONSES[intent] || RESPONSES.general;
    return handler();
}
