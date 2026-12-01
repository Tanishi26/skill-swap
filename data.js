/* Skill-Swap demo data. All people, projects and conversations are synthetic. */
window.DATA = {
  me: {
    id: "aarav", name: "Aarav", age: 20, avatar: "assets/portraits/aarav.jpg",
    program: "B.Tech CSE · 3rd year", campus: "IIIT Hyderabad",
    bring: ["Machine learning", "Python", "Data viz"],
    need: ["Embedded", "UI design", "Backend"],
    mode: "Hackathon", hours: 8, commitment: "Serious", days: [0, 0, 1, 0, 1, 1, 1],
    interests: ["Health tech", "Hackathons", "Open source"],
    palette: ["#ff5f3a", "#ffb35c", "#3b1d6e"],
    prompts: [
      { q: "A project I'm proud of", a: "A sleep-stage classifier from smartwatch data. 91% accuracy, and it runs on the watch." },
      { q: "I work best when", a: "We agree who owns what on day one and check in every few days." },
    ],
    work: [{ kind: "GitHub", title: "sleep-stage-net", meta: "PyTorch · 42 stars", verified: true }],
    passport: { reply: "~3 h", pacts: [2, 2], again: [3, 3], tags: ["Delivers on time", "Communicates early"] },
  },

  modes: [
    { id: "Hackathon", sub: "48-hour sprints", palette: ["#ff6a3d", "#ffd36b", "#3a0f2e"] },
    { id: "Course project", sub: "A semester together", palette: ["#5b6cff", "#9fe7ff", "#121a4a"] },
    { id: "Startup", sub: "Build something real", palette: ["#1fe3a3", "#d7ff3a", "#06281f"] },
    { id: "Research", sub: "Labs & papers", palette: ["#ff4fa3", "#b48cff", "#2a0b33"] },
  ],

  skills: ["Machine learning", "Python", "Data viz", "Embedded", "UI design", "Backend", "Frontend", "Mobile", "IoT", "PCB design",
    "Figma", "Product", "Pitching", "Game dev", "3D / Blender", "NLP", "CAD", "Firmware", "Marketing", "Research"],

  people: [
    {
      id: "kavya", name: "Kavya", age: 24, avatar: "assets/portraits/kavya.jpg", program: "M.Tech ECE · researcher", campus: "IIIT Hyderabad",
      bring: ["Embedded", "IoT", "PCB design", "Firmware"], need: ["Machine learning", "UI design"], mode: "Hackathon", hours: 6, commitment: "Serious",
      days: [0, 0, 0, 0, 1, 1, 1], interests: ["Health tech", "Hardware", "Mentoring"], palette: ["#ff8a3d", "#ff3d6e", "#2b0a1f"],
      prompts: [
        { q: "A project I'm proud of", a: "A smart door lock that unlocks over Bluetooth and logs every entry. Built it from the PCB up." },
        { q: "Green flag in a teammate", a: "A curious mind first, then the time they can actually put in." },
        { q: "I'll bring to the team", a: "Sensors, firmware, and someone who reads datasheets for fun." },
      ],
      work: [{ kind: "GitHub", title: "smart-lock", meta: "C · ESP32 · 18 stars", verified: true }, { kind: "Award", title: "HackIIIT 2025 finalist", meta: "Hardware track", verified: true }],
      passport: { reply: "~1 day", pacts: [3, 3], again: [4, 4], tags: ["Delivers on time", "Helps others"] },
      mutual: ["Riya"], likesBack: true,
    },
    {
      id: "meera", name: "Meera", age: 21, avatar: "assets/portraits/meera.jpg", program: "B.Des · 3rd year", campus: "University of Hyderabad",
      bring: ["UI design", "Figma", "Product"], need: ["Frontend", "Machine learning"], mode: "Hackathon", hours: 10, commitment: "All-in",
      days: [1, 0, 1, 0, 1, 1, 1], interests: ["Health tech", "Accessibility", "Illustration"], palette: ["#ffd23f", "#ff7ab6", "#3d1240"],
      prompts: [
        { q: "A project I'm proud of", a: "Redesigned our campus bus app. Complaints dropped by half in a month." },
        { q: "I work best when", a: "I can sketch ten bad ideas before I have to commit to one." },
        { q: "My hackathon ritual", a: "Paper wireframes in the first hour. Always." },
      ],
      work: [{ kind: "Behance", title: "Campus Bus redesign", meta: "Case study · 2.1k views", verified: true }],
      passport: { reply: "~2 h", pacts: [4, 4], again: [5, 5], tags: ["Communicates early", "Delivers on time"] },
      mutual: ["Riya", "Kabir"], likesBack: true,
    },
    {
      id: "arjun", name: "Arjun", age: 22, avatar: "assets/portraits/arjun.jpg", program: "B.Tech CSE · 4th year", campus: "IIIT Hyderabad",
      bring: ["Backend", "Python", "Firmware"], need: ["UI design", "Product"], mode: "Startup", hours: 12, commitment: "All-in",
      days: [1, 1, 1, 1, 1, 0, 0], interests: ["Fintech", "Open source", "Coffee"], palette: ["#3dffb5", "#2f7bff", "#07202a"],
      prompts: [
        { q: "A project I'm proud of", a: "An API that serves 40k requests a day for a college fest. Zero downtime." },
        { q: "Green flag in a teammate", a: "You say 'I'm stuck' on day two, not day nine." },
        { q: "I'll bring to the team", a: "Clean backends, and very strong coffee." },
      ],
      work: [{ kind: "GitHub", title: "fest-api", meta: "Go · Postgres · 64 stars", verified: true }],
      passport: { reply: "~5 h", pacts: [5, 6], again: [5, 6], tags: ["Delivers on time"] },
      mutual: [], likesBack: false,
    },
    {
      id: "sana", name: "Sana", age: 23, avatar: "assets/portraits/sana.jpg", program: "MS by Research · NLP lab", campus: "IIIT Hyderabad",
      bring: ["NLP", "Machine learning", "Research"], need: ["Frontend", "Backend"], mode: "Research", hours: 6, commitment: "Serious",
      days: [1, 1, 0, 1, 0, 0, 1], interests: ["Indian languages", "Education", "Data"], palette: ["#7b5cff", "#4fd1ff", "#140a3a"],
      prompts: [
        { q: "A project I'm proud of", a: "A Telugu-English code-mixing dataset that two other labs now use." },
        { q: "I work best when", a: "The question is clear, even if the answer isn't." },
      ],
      work: [{ kind: "Paper", title: "Code-mixed sentiment in Telugu", meta: "Workshop paper · 2026", verified: true }],
      passport: { reply: "~1 day", pacts: [2, 2], again: [3, 3], tags: ["Helps others"] },
      mutual: ["Kabir"], likesBack: false,
    },
    {
      id: "rohan", name: "Rohan", age: 24, avatar: "assets/portraits/rohan.jpg", program: "Founder · PaySplit", campus: "CIE, IIIT-H",
      bring: ["Product", "Pitching", "Marketing"], need: ["Backend", "Mobile", "UI design"], mode: "Startup", hours: 20, commitment: "All-in",
      days: [1, 1, 1, 1, 1, 1, 0], interests: ["Fintech", "Students", "Growth"], palette: ["#d7ff3a", "#1fe3a3", "#0c2a14"],
      prompts: [
        { q: "What I'm building", a: "PaySplit: split hostel and trip expenses in one tap, settled over UPI." },
        { q: "Skill can be hired. What can't?", a: "Commitment. I need someone who'll still care in week six." },
      ],
      work: [{ kind: "Startup", title: "PaySplit", meta: "1.2k beta users · CIE cohort", verified: true }],
      passport: { reply: "~1 h", pacts: [1, 1], again: [2, 2], tags: ["Communicates early"] },
      mutual: ["Riya"], likesBack: true,
    },
    {
      id: "tara", name: "Tara", age: 20, avatar: "assets/portraits/tara.jpg", program: "B.Tech CSD · 2nd year", campus: "IIIT Hyderabad",
      bring: ["Game dev", "3D / Blender", "Frontend"], need: ["Backend", "Machine learning"], mode: "Hackathon", hours: 8, commitment: "Explore",
      days: [0, 0, 1, 1, 0, 1, 1], interests: ["Games", "Pixel art", "Music"], palette: ["#b44bff", "#ff4fd8", "#1d0730"],
      prompts: [
        { q: "A project I'm proud of", a: "A rhythm game I built in 48 hours that 300 people played at a game jam." },
        { q: "Green flag in a teammate", a: "Shares the half-broken build instead of hiding it." },
      ],
      work: [{ kind: "itch.io", title: "Beat Bloom", meta: "Game jam · 300 plays", verified: false }],
      passport: { reply: "~4 h", pacts: [0, 0], again: [0, 0], tags: [], isNew: true },
      mutual: [], likesBack: true,
    },
    {
      id: "dev", name: "Dev", age: 22, avatar: "assets/portraits/dev.jpg", program: "B.Tech CSE · 4th year", campus: "University of Hyderabad",
      bring: ["Frontend", "Mobile", "UI design"], need: ["Machine learning", "Backend"], mode: "Course project", hours: 7, commitment: "Serious",
      days: [1, 0, 1, 0, 1, 1, 0], interests: ["Health tech", "Flutter", "Running"], palette: ["#ff5f3a", "#ffd36b", "#2c1004"],
      prompts: [
        { q: "A project I'm proud of", a: "A Flutter app for my mother's clinic: bookings went from a notebook to a phone." },
        { q: "I'll bring to the team", a: "Screens that ship, and patience with merge conflicts." },
      ],
      work: [{ kind: "Play Store", title: "ClinicQ", meta: "Flutter · 500+ installs", verified: true }],
      passport: { reply: "~6 h", pacts: [3, 4], again: [3, 4], tags: ["Helps others"] },
      mutual: ["Kabir"], likesBack: false,
    },
    {
      id: "rahul", name: "Rahul", age: 26, avatar: "assets/portraits/rahul.jpg", program: "Founder · Print15k", campus: "Product Labs",
      bring: ["CAD", "Product", "Pitching"], need: ["Firmware", "Embedded", "Backend"], mode: "Startup", hours: 25, commitment: "All-in",
      days: [1, 1, 1, 1, 1, 1, 1], interests: ["Hardware", "Manufacturing", "3D printing"], palette: ["#ff9a2f", "#ff3d3d", "#2a0906"],
      prompts: [
        { q: "What I'm building", a: "A reliable 3D printer under ₹15,000 for students and small labs." },
        { q: "Skill can be hired. What can't?", a: "Passion for the product. That's what I look for first." },
      ],
      work: [{ kind: "Startup", title: "Print15k", meta: "Prototype v3 · Product Labs", verified: true }],
      passport: { reply: "~2 h", pacts: [2, 3], again: [2, 3], tags: ["Communicates early"] },
      mutual: [], likesBack: true,
    },
  ],

  projects: [
    { id: "p1", by: "rohan", title: "PaySplit", tag: "Startup", line: "Split hostel and trip expenses in one tap, settled over UPI.",
      roles: ["Backend", "Mobile"], hours: 12, deadline: "Demo day · 15 Jan", commitment: "All-in", applicants: 7, palette: ["#d7ff3a", "#1fe3a3", "#0c2a14"] },
    { id: "p2", by: "rahul", title: "Print15k firmware", tag: "Startup", line: "Firmware for a ₹15k 3D printer: motion control and thermal safety.",
      roles: ["Firmware", "Embedded"], hours: 10, deadline: "Prototype v4 · 20 Dec", commitment: "All-in", applicants: 3, palette: ["#ff9a2f", "#ff3d3d", "#2a0906"] },
    { id: "p3", by: "sana", title: "Telugu learning bot", tag: "Research", line: "A chatbot that helps school kids practise Telugu, built on our NLP lab's dataset.",
      roles: ["Frontend", "Backend"], hours: 6, deadline: "Paper deadline · 10 Feb", commitment: "Serious", applicants: 4, palette: ["#7b5cff", "#4fd1ff", "#140a3a"] },
    { id: "p4", by: "tara", title: "Rhythm game jam", tag: "Hackathon", line: "48-hour game jam: a rhythm game where the beat grows a garden.",
      roles: ["Backend", "Machine learning"], hours: 8, deadline: "Game jam · 6 Dec", commitment: "Explore", applicants: 9, palette: ["#b44bff", "#ff4fd8", "#1d0730"] },
  ],

  incoming: [
    { from: "meera", on: "A project I'm proud of", note: "A sleep classifier on a watch?! I'd love to design the companion app for this. Free all weekend.", role: "UI design", time: "8 h", ago: "2 h ago" },
    { from: "dev", on: "Your project · Health band", note: "I've shipped a health app in Flutter. Need a mobile dev for the band?", role: "Mobile", time: "6 h", ago: "Yesterday", via: "Kabir" },
  ],

  matches: [
    { with: "arjun", since: "3 days ago", unread: 1, chat: [
      { me: false, t: "Hey Aarav! Saw your sleep-stage project. The model is cool, but who's doing the backend?", ts: "Mon" },
      { me: true, t: "Nobody yet, honestly. That's why I liked your fest-api prompt 😄", ts: "Mon" },
      { me: false, t: "Ha. I can give ~10 h a week until the hackathon. Want to lock roles?", ts: "Tue" },
    ] },
  ],

  icebreakers: ["What would you want to own on this team?", "How many hours can you give each week?", "What's a deadline you can't move?"],
};
