
const fs = require('fs');
const path = require('path');

// --- Configuration ---
const EVENT_START_TIME = '10:00 AM';
const TALK_DURATION_MINUTES = 60;
const TRANSITION_DURATION_MINUTES = 10;
const LUNCH_DURATION_MINUTES = 60;
const LUNCH_BREAK_AFTER_TALK_INDEX = 3; // After the 3rd talk (0-indexed)

// --- Dummy Talk Data ---
const talksData = [
    {
        title: "The Future of AI in Healthcare",
        speakers: ["Dr. Anya Sharma", "Prof. Ben Carter"],
        categories: ["AI", "Healthcare", "Innovation"],
        duration: TALK_DURATION_MINUTES,
        description: "Explore cutting-cutting-edge applications of artificial intelligence in diagnosing diseases, personalizing treatments, and improving patient outcomes."
    },
    {
        title: "Quantum Computing: Beyond the Hype",
        speakers: ["Dr. Lena Petrova"],
        categories: ["Quantum", "Technology", "Future"],
        duration: TALK_DURATION_MINUTES,
        description: "A deep dive into the practicalities and potential of quantum computing, separating realistic applications from speculative claims."
    },
    {
        title: "Sustainable Software Engineering Practices",
        speakers: ["Mr. Carlos Rivera"],
        categories: ["Sustainability", "Software Development", "Ethics"],
        duration: TALK_DURATION_MINUTES,
        description: "Learn how to build software with a focus on environmental impact, energy efficiency, and long-term maintainability."
    },
    {
        title: "Cybersecurity in the Age of Remote Work",
        speakers: ["Ms. Emily White"],
        categories: ["Cybersecurity", "Remote Work", "Networking"],
        duration: TALK_DURATION_MINUTES,
        description: "Understand the new challenges and best practices for securing data and systems in a distributed workforce environment."
    },
    {
        title: "Building Scalable Microservices with Node.js",
        speakers: ["Mr. David Kim", "Ms. Sarah Lee"],
        categories: ["Node.js", "Microservices", "Backend"],
        duration: TALK_DURATION_MINUTES,
        description: "A practical guide to designing and implementing robust, scalable microservices architectures using Node.js."
    },
    {
        title: "Demystifying Blockchain: Beyond Cryptocurrencies",
        speakers: ["Dr. Sophia Chen"],
        categories: ["Blockchain", "Distributed Systems", "Finance"],
        duration: TALK_DURATION_MINUTES,
        description: "Uncover the fundamental principles of blockchain technology and its applications in various industries beyond digital currencies."
    }
];

// --- Helper Functions ---
function addMinutes(date, minutes) {
    return new Date(date.getTime() + minutes * 60000);
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

// --- Schedule Generation ---
function generateSchedule(talks) {
    const schedule = [];
    let currentDateTime = new Date();
    // Set initial time to today's date with event start time
    const [time, period] = EVENT_START_TIME.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0; // 12 AM is 0 hours
    currentDateTime.setHours(hours, minutes, 0, 0);

    for (let i = 0; i < talks.length; i++) {
        const talk = talks[i];
        const startTime = currentDateTime;
        const endTime = addMinutes(startTime, talk.duration);

        schedule.push({
            type: 'talk',
            ...talk,
            startTime: formatTime(startTime),
            endTime: formatTime(endTime)
        });

        currentDateTime = endTime;

        if (i === LUNCH_BREAK_AFTER_TALK_INDEX - 1) {
            // Add lunch break
            const lunchStartTime = currentDateTime;
            const lunchEndTime = addMinutes(lunchStartTime, LUNCH_DURATION_MINUTES);
            schedule.push({
                type: 'break',
                title: 'Lunch Break',
                startTime: formatTime(lunchStartTime),
                endTime: formatTime(lunchEndTime),
                duration: LUNCH_DURATION_MINUTES
            });
            currentDateTime = lunchEndTime;
            // Add transition after lunch
            if (i < talks.length - 1) {
                currentDateTime = addMinutes(currentDateTime, TRANSITION_DURATION_MINUTES);
            }
        } else if (i < talks.length - 1) {
            // Add transition between talks
            currentDateTime = addMinutes(currentDateTime, TRANSITION_DURATION_MINUTES);
        }
    }
    return schedule;
}

const generatedSchedule = generateSchedule(talksData);

// --- HTML Template ---
const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tech Talks Event</title>
    <style>
        {{CSS}}
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Tech Talks 2026</h1>
            <p>A day of insightful technical discussions.</p>
        </header>

        <main>
            <section class="schedule-section">
                <h2>Event Schedule</h2>
                <div class="search-bar">
                    <input type="text" id="categorySearch" placeholder="Search by category (e.g., AI, Node.js)">
                </div>
                <div id="schedule">
                    <!-- Schedule will be rendered here by JavaScript -->
                </div>
            </section>
        </main>

        <footer>
            <p>&copy; 2026 Tech Talks. All rights reserved.</p>
        </footer>
    </div>

    <script>
        {{JS}}
    </script>
</body>
</html>
`;

// --- CSS Content (minimal and professional) ---
const cssContent = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf8');

// --- JavaScript Content ---
let jsContent = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');
// Inject schedule data into the jsContent string
jsContent = jsContent.replace('const scheduleData = {}; // Placeholder', `const scheduleData = ${JSON.stringify(generatedSchedule, null, 2)};`);

// --- Generate Final HTML ---
let finalHtml = htmlTemplate
    .replace('{{CSS}}', cssContent)
    .replace('{{JS}}', jsContent);

fs.writeFileSync(path.join(__dirname, 'index.html'), finalHtml, 'utf8');

console.log('index.html generated successfully!');
