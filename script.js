document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('categorySearch');
    const scheduleData = [
  {
    "type": "talk",
    "title": "The Future of AI in Healthcare",
    "speakers": [
      "Dr. Anya Sharma",
      "Prof. Ben Carter"
    ],
    "categories": [
      "AI",
      "Healthcare",
      "Innovation"
    ],
    "duration": 60,
    "description": "Explore cutting-cutting-edge applications of artificial intelligence in diagnosing diseases, personalizing treatments, and improving patient outcomes.",
    "startTime": "10:00 AM",
    "endTime": "11:00 AM"
  },
  {
    "type": "talk",
    "title": "Quantum Computing: Beyond the Hype",
    "speakers": [
      "Dr. Lena Petrova"
    ],
    "categories": [
      "Quantum",
      "Technology",
      "Future"
    ],
    "duration": 60,
    "description": "A deep dive into the practicalities and potential of quantum computing, separating realistic applications from speculative claims.",
    "startTime": "11:10 AM",
    "endTime": "12:10 PM"
  },
  {
    "type": "talk",
    "title": "Sustainable Software Engineering Practices",
    "speakers": [
      "Mr. Carlos Rivera"
    ],
    "categories": [
      "Sustainability",
      "Software Development",
      "Ethics"
    ],
    "duration": 60,
    "description": "Learn how to build software with a focus on environmental impact, energy efficiency, and long-term maintainability.",
    "startTime": "12:20 PM",
    "endTime": "01:20 PM"
  },
  {
    "type": "break",
    "title": "Lunch Break",
    "startTime": "01:20 PM",
    "endTime": "02:20 PM",
    "duration": 60
  },
  {
    "type": "talk",
    "title": "Cybersecurity in the Age of Remote Work",
    "speakers": [
      "Ms. Emily White"
    ],
    "categories": [
      "Cybersecurity",
      "Remote Work",
      "Networking"
    ],
    "duration": 60,
    "description": "Understand the new challenges and best practices for securing data and systems in a distributed workforce environment.",
    "startTime": "02:30 PM",
    "endTime": "03:30 PM"
  },
  {
    "type": "talk",
    "title": "Building Scalable Microservices with Node.js",
    "speakers": [
      "Mr. David Kim",
      "Ms. Sarah Lee"
    ],
    "categories": [
      "Node.js",
      "Microservices",
      "Backend"
    ],
    "duration": 60,
    "description": "A practical guide to designing and implementing robust, scalable microservices architectures using Node.js.",
    "startTime": "03:40 PM",
    "endTime": "04:40 PM"
  },
  {
    "type": "talk",
    "title": "Demystifying Blockchain: Beyond Cryptocurrencies",
    "speakers": [
      "Dr. Sophia Chen"
    ],
    "categories": [
      "Blockchain",
      "Distributed Systems",
      "Finance"
    ],
    "duration": 60,
    "description": "Uncover the fundamental principles of blockchain technology and its applications in various industries beyond digital currencies.",
    "startTime": "04:50 PM",
    "endTime": "05:50 PM"
  }
]; for injected data

    function renderSchedule(data) {
        scheduleContainer.innerHTML = ''; // Clear previous content
        data.forEach(item => {
            let cardHtml = '';
            if (item.type === 'talk') {
                cardHtml = `
                    <div class="talk-card">
                        <p class="time">${item.startTime} - ${item.endTime}</p>
                        <h3>${item.title}</h3>
                        <p class="speakers">Speakers: ${item.speakers.join(', ')}</p>
                        <p class="categories">
                            ${item.categories.map(cat => `<span>${cat}</span>`).join('')}
                        </p>
                        <p class="description">${item.description}</p>
                    </div>
                `;
            } else if (item.type === 'break') {
                cardHtml = `
                    <div class="break-card">
                        <p class="time">${item.startTime} - ${item.endTime}</p>
                        <h3>${item.title}</h3>
                    </div>
                `;
            }
            scheduleContainer.innerHTML += cardHtml;
        });
    }

    function filterSchedule() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = scheduleData.filter(item => {
            if (item.type === 'talk') {
                return item.categories.some(cat => cat.toLowerCase().includes(searchTerm));
            }
            return true; // Always show breaks
        });
        renderSchedule(filtered);
    }

    searchInput.addEventListener('keyup', filterSchedule);
    searchInput.addEventListener('change', filterSchedule); // For clearing with X button in some browsers

    // Initial render
    renderSchedule(scheduleData);
});
