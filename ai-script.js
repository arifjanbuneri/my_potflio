const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("send");
const typing = document.getElementById("typing");

function addUserMessage(text) {
    chatBox.innerHTML += `
        <div class="user-message">
            <div class="text">${text}</div>
        </div>
    `;
    scrollBottom();
}

function addBotMessage(text) {
    // Create the message container first (empty text)
    const messageId = "bot-msg-" + Date.now();

    chatBox.innerHTML += `
        <div class="bot-message">
            <div class="avatar">🤖</div>
            <div class="text" id="${messageId}"></div>
        </div>
    `;

    scrollBottom();

    typeWriterEffect(messageId, text);
}

function typeWriterEffect(elementId, htmlText) {

    const el = document.getElementById(elementId);

    // Strip HTML tags to type out plain characters, but allow <br> to act as line breaks
    let index = 0;
    const speed = 18; // ms per character — lower = faster typing

    function type() {

        if (index < htmlText.length) {

            // Handle <br> as a single unit instead of typing tag char by char
            if (htmlText.substring(index, index + 4) === "<br>") {
                el.innerHTML += "<br>";
                index += 4;
            } else {
                el.innerHTML += htmlText.charAt(index);
                index++;
            }

            scrollBottom();

            setTimeout(type, speed);

        }
    }

    type();
}

function scrollBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {

    const text = messageInput.value.trim();

    if (text === "") return;

    addUserMessage(text);

    messageInput.value = "";

    // Show typing indicator
    typing.style.display = "block";

    try {

        // Load bot data
        const response = await fetch("arif.json");
        const botData = await response.json();

        // Common stopwords that should NOT count towards a match
        // (prevents wrong matches like "age" matching "education" just because
        //  both questions contain words like "arif", "is", "kya", "the" etc.)
        const stopwords = new Set([
            "is", "are", "the", "a", "an", "of", "to", "you", "your", "my",
            "me", "i", "what", "who", "where", "when", "why", "how", "do",
            "does", "did", "can", "could", "will", "would", "about", "tell",
            "kia", "kya", "hai", "ka", "ki", "ke", "k", "se", "me", "ko",
            "mai", "main", "ap", "aap", "bare", "btao", "bataye", "please",
            "pls", "and", "or", "for", "in", "on", "at", "this", "that",
            "arif"
        ]);

        // Clean user message
        const cleanText = text
            .toLowerCase()
            .replace(/[^\w\s]/g, "")
            .trim();

        const userWords = cleanText.split(/\s+/);

        // Meaningful words only (excluding stopwords) used for confidence check
        const meaningfulUserWords = userWords.filter(w => !stopwords.has(w));

        let scoredMatches = [];

        // ==========================
        // Score every question by MEANINGFUL word overlap
        // (fixes "good night" matching "good morning" etc.
        //  and prevents stopword-only overlaps like "age" matching unrelated topics)
        // ==========================
        for (const item of botData) {

            const question = item.question
                .toLowerCase()
                .replace(/[^\w\s]/g, "")
                .trim();

            const keywords = question.split(/\s+/).filter(w => !stopwords.has(w));

            let score = 0;

            // Exact full question match gets a big boost
            if (question === cleanText) {
                score = 999;
            } else {
                for (const word of meaningfulUserWords) {
                    if (keywords.includes(word)) {
                        score++;
                    }
                }
            }

            if (score > 0) {
                scoredMatches.push({ answer: item.answer, score });
            }
        }

        let reply;

        // Fallback message — used when no confident/meaningful match is found
        // (e.g. user asks something unrelated, or about themselves instead of Arif).
        // Instead of guessing or giving wrong info, the bot redirects the user
        // back to Arif-related topics only.
        const generalInfoFallback =
            "I'm sorry, I can only answer questions related to Arif — his education, " +
            "skills, experience, projects, and services. Please ask me something about Arif. 🙂";

        if (scoredMatches.length > 0) {

            // Find the highest score among all matches
            const maxScore = Math.max(...scoredMatches.map(m => m.score));

            // Exact match (score 999) always wins, even if all words were stopwords
            // (fixes "who is arif" failing because "who", "is", "arif" are all stopwords)
            if (maxScore >= 999) {
                const bestMatch = scoredMatches.find(m => m.score === maxScore);
                reply = bestMatch.answer;
            } else if (meaningfulUserWords.length > 0 && maxScore >= 1) {
                // Pick ONLY the first item that has the highest score
                // (always returns a single answer, never combines multiple topics)
                const bestMatch = scoredMatches.find(m => m.score === maxScore);
                reply = bestMatch.answer;
            } else {
                reply = generalInfoFallback;
            }

        } else {
            reply = generalInfoFallback;
        }

        // Random thinking time (1-2 seconds)
        const thinkingTime = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {

            typing.style.display = "none";

            addBotMessage(reply);

        }, thinkingTime);

    } catch (error) {

        console.error(error);

        setTimeout(() => {

            typing.style.display = "none";

            addBotMessage("❌ Error loading arif.json");

        }, 1000);

    }

}

// Send button
sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
messageInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter" && !e.shiftKey) {

        e.preventDefault();

        sendMessage();

    }

});