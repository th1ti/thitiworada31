const quizData = [
    // 1. Python & Programming (10 ข้อ)
    {
        category: "Python & Programming",
        question: "คำสั่งใดใช้แสดงผลข้อความออกทางหน้าจอในภาษา Python?",
        options: ["input()", "print()", "show()", "display()"],
        answer: 1
    },
    {
        category: "Python & Programming",
        question: "ข้อใดคือการประกาศตัวแปรที่ถูกต้องใน Python?",
        options: ["var x = 10", "int x = 10", "x = 10", "dim x = 10"],
        answer: 2
    },
    {
        category: "Python & Programming",
        question: "สัญลักษณ์ใดใช้สำหรับการคอมเมนต์ (Comment) บรรทัดเดียวใน Python?",
        options: ["//", "/* */", "#", "--"],
        answer: 2
    },
    {
        category: "Python & Programming",
        question: "ชนิดข้อมูลใดใช้เก็บค่าความจริง (True/False)?",
        options: ["String", "Integer", "Boolean", "Float"],
        answer: 2
    },
    {
        category: "Python & Programming",
        question: "ถ้า a = 5 และ b = 2 ผลลัพธ์ของ a ** b คืออะไร?",
        options: ["10 (คูณ)", "25 (ยกกำลัง)", "7 (บวก)", "2.5 (หาร)"],
        answer: 1
    },
    {
        category: "Python & Programming",
        question: "โครงสร้างควบคุมใดใช้สำหรับทำซ้ำ?",
        options: ["if-else", "def", "for loop", "import"],
        answer: 2
    },
    {
        category: "Python & Programming",
        question: "ข้อใดไม่ใช่ชนิดข้อมูลพื้นฐานใน Python?",
        options: ["List", "Dictionary", "Array (Built-in)", "Tuple"],
        answer: 2 // Array ต้องใช้ library เช่น numpy หรือ array module
    },
    {
        category: "Python & Programming",
        question: "คำสั่งใดใช้รับค่าจากคีย์บอร์ด?",
        options: ["scan()", "get()", "input()", "read()"],
        answer: 2
    },
    {
        category: "Python & Programming",
        question: "Indentation (การย่อหน้า) ใน Python มีความสำคัญอย่างไร?",
        options: ["เพื่อความสวยงามเท่านั้น", "กำหนดขอบเขตของบล็อกคำสั่ง", "ไม่มีผลต่อการทำงาน", "ใช้แทนการคอมเมนต์"],
        answer: 1
    },
    {
        category: "Python & Programming",
        question: "ไลบรารีใดนิยมใช้จัดการข้อมูลแบบตารางใน Python?",
        options: ["Pandas", "Requests", "Flask", "PyGame"],
        answer: 0
    },

    // 2. Data Science & AI (10 ข้อ)
    {
        category: "Data Science & AI",
        question: "AI ย่อมาจากคําว่าอะไร?",
        options: ["Artificial Information", "Artificial Intelligence", "Automated Intelligence", "Advanced Input"],
        answer: 1
    },
    {
        category: "Data Science & AI",
        question: "กระบวนการใดคือการสอนให้คอมพิวเตอร์เรียนรู้จากข้อมูล?",
        options: ["Data Mining", "Machine Learning", "Cloud Computing", "Web Scraping"],
        answer: 1
    },
    {
        category: "Data Science & AI",
        question: "Big Data มีลักษณะเด่น 3V ยกเว้นข้อใด?",
        options: ["Volume (ปริมาณ)", "Velocity (ความเร็ว)", "Variety (ความหลากหลาย)", "Visual (ภาพ)"],
        answer: 3
    },
    {
        category: "Data Science & AI",
        question: "ขั้นตอนแรกของกระบวนการ Data Science คืออะไร?",
        options: ["การสร้างโมเดล", "การตั้งคำถาม/เข้าใจปัญหา", "การทำความสะอาดข้อมูล", "การนำเสนอข้อมูล"],
        answer: 1
    },
    {
        category: "Data Science & AI",
        question: "ChatGPT จัดเป็น AI ประเภทใด?",
        options: ["Generative AI", "Analytical AI", "Robotics", "Computer Vision"],
        answer: 0
    },
    {
        category: "Data Science & AI",
        question: "การนำเสนอข้อมูลด้วยกราฟเรียกว่าอะไร?",
        options: ["Data Cleaning", "Data Visualization", "Data Wrangling", "Data Entry"],
        answer: 1
    },
    {
        category: "Data Science & AI",
        question: "ข้อใดคือตัวอย่างของ Supervised Learning?",
        options: ["การจำแนกอีเมลขยะ (Spam Filtering)", "การหาลูกค้ากลุ่มเป้าหมาย (Clustering)", "การเล่นเกม (Reinforcement)", "ไม่มีข้อถูก"],
        answer: 0
    },
    {
        category: "Data Science & AI",
        question: "Deep Learning จำลองการทำงานเลียนแบบสิ่งใด?",
        options: ["ระบบสุริยะ", "โครงข่ายประสาทมนุษย์", "วงจรไฟฟ้า", "ระบบจราจร"],
        answer: 1
    },
    {
        category: "Data Science & AI",
        question: "ข้อมูลที่มีค่าสูญหาย (Missing Value) ควรทำอย่างไรก่อนนำไปวิเคราะห์?",
        options: ["ลบหรือเติมค่าที่เหมาะสม", "ปล่อยทิ้งไว้", "เปลี่ยนเป็น 0 เสมอ", "หยุดการวิเคราะห์"],
        answer: 0
    },
    {
        category: "Data Science & AI",
        question: "จริยธรรม AI (AI Ethics) ข้อใดสำคัญที่สุด?",
        options: ["ความรวดเร็ว", "ความประหยัด", "ความเป็นธรรมและความโปร่งใส", "ความซับซ้อน"],
        answer: 2
    },

    // 3. Digital Literacy & Cyber Security (10 ข้อ)
    {
        category: "Digital Literacy & Security",
        question: "การหลอกลวงทางออนไลน์ด้วยการปลอมแปลงอีเมลเรียกว่าอะไร?",
        options: ["Phishing", "Hacking", "Spamming", "DDoS"],
        answer: 0
    },
    {
        category: "Digital Literacy & Security",
        question: "รหัสผ่านที่ปลอดภัยควรมีลักษณะอย่างไร?",
        options: ["วันเกิดตัวเอง", "12345678", "ตัวเลขผสมตัวอักษรและสัญลักษณ์", "ชื่อสัตว์เลี้ยง"],
        answer: 2
    },
    {
        category: "Digital Literacy & Security",
        question: "2FA คืออะไร?",
        options: ["2 Fast Apps", "2-Factor Authentication", "2 Files Access", "2 Firewalls Active"],
        answer: 1
    },
    {
        category: "Digital Literacy & Security",
        question: "ข้อใดคือ Digital Footprint?",
        options: ["รอยนิ้วมือสแกนเข้างาน", "ประวัติการใช้งานและข้อมูลที่ทิ้งไว้บนโลกออนไลน์", "รอยเท้าดิจิทัลในเกม", "ขนาดไฟล์ดิจิทัล"],
        answer: 1
    },
    {
        category: "Digital Literacy & Security",
        question: "PDPA เกี่ยวข้องกับอะไร?",
        options: ["การคุ้มครองข้อมูลส่วนบุคคล", "การปราบปรามการทุจริต", "มาตรฐานสินค้าอุตสาหกรรม", "กฎจราจรทางบก"],
        answer: 0
    },
    {
        category: "Digital Literacy & Security",
        question: "มัลแวร์ (Malware) ที่เรียกค่าไถ่ไฟล์ข้อมูล เรียกว่าอะไร?",
        options: ["Spyware", "Adware", "Ransomware", "Trojan"],
        answer: 2
    },
    {
        category: "Digital Literacy & Security",
        question: "การกลั่นแกล้งบนโลกออนไลน์ เรียกว่าอะไร?",
        options: ["Cyberbullying", "Cyberpunk", "Online Gaming", "Social Sharing"],
        answer: 0
    },
    {
        category: "Digital Literacy & Security",
        question: "เมื่อใช้คอมพิวเตอร์สาธารณะ ควรทำสิ่งใดหลังจากใช้งานเสร็จ?",
        options: ["ปิดหน้าจอ", "Log out (ออกจากระบบ)", "ลบประวัติการค้นหาเท่านั้น", "เปิดเครื่องทิ้งไว้"],
        answer: 1
    },
    {
        category: "Digital Literacy & Security",
        question: "ข้อใดคือ Fake News?",
        options: ["ข่าวที่ตรวจสอบแหล่งที่มาได้", "ข่าวบิดเบือนหรือข้อมูลเท็จ", "ข่าวพยากรณ์อากาศ", "บทความวิชาการ"],
        answer: 1
    },
    {
        category: "Digital Literacy & Security",
        question: "สัญลักษณ์กุญแจ (HTTPS) บน URL bar หมายความว่าอะไร?",
        options: ["เว็บไซต์นี้แจกฟรี", "การเชื่อมต่อถูกเข้ารหัสปลอดภัย", "เว็บไซต์นี้ถูกปิดกั้น", "เป็นเว็บไซต์ของรัฐบาล"],
        answer: 1
    },

    // 4. Project & Portfolio (10 ข้อ)
    {
        category: "Project & Portfolio",
        question: "ขั้นตอนแรกของการทำโครงงานคือกิจกรรมใด?",
        options: ["เขียนรายงาน", "คัดเลือกหัวข้อที่สนใจ", "นำเสนอผลงาน", "ออกแบบโลโก้"],
        answer: 1
    },
    {
        category: "Project & Portfolio",
        question: "Portfolio คืออะไร?",
        options: ["แฟ้มสะสมผลงาน", "สมุดการบ้าน", "หนังสือเรียน", "ใบเกรด"],
        answer: 0
    },
    {
        category: "Project & Portfolio",
        question: "Soft Skill ข้อใดสำคัญในการทำงานกลุ่ม?",
        options: ["การเขียนโค้ด", "การสื่อสารและการทำงานร่วมกัน", "การวาดรูป", "การคำนวณเลขเร็ว"],
        answer: 1
    },
    {
        category: "Project & Portfolio",
        question: "เครื่องมือใดช่วยบริหารจัดการงานในโปรเจกต์ (Project Management)?",
        options: ["Trello / Notion", "Photoshop", "Netflix", "Spotify"],
        answer: 0
    },
    {
        category: "Project & Portfolio",
        question: "การนำเสนอผลงานที่ดีควรเน้นเรื่องใด?",
        options: ["พูดให้นานที่สุด", "มีตัวหนังสือเยอะๆ", "ความชัดเจน กระชับ และสื่อสารตรงประเด็น", "ใช้วิดีโอทั้งหมด"],
        answer: 2
    },
    {
        category: "Project & Portfolio",
        question: "Feedback มีประโยชน์อย่างไรในการทำโครงงาน?",
        options: ["เพื่อบั่นทอนกำลังใจ", "เพื่อนำมาปรับปรุงและพัฒนาให้ดียิ่งขึ้น", "เพื่อหาคนผิด", "ไม่มีประโยชน์"],
        answer: 1
    },
    {
        category: "Project & Portfolio",
        question: "ส่วนประกอบใด ไม่จำเป็น ต้องอยู่ใน Portfolio สมัครงาน/เรียนต่อ?",
        options: ["ประวัติส่วนตัว", "ผลงานที่โดดเด่น", "รายการอาหารที่ชอบ", "ทักษะและความสามารถ"],
        answer: 2
    },
    {
        category: "Project & Portfolio",
        question: "การทำ Prototype (ต้นแบบ) มีจุดประสงค์เพื่ออะไร?",
        options: ["เพื่อทดสอบแนวคิดก่อนสร้างจริง", "เพื่อความสวยงาม", "เพื่อประหยัดเวลาทำรายงาน", "เพื่อขายทันที"],
        answer: 0
    },
    {
        category: "Project & Portfolio",
        question: "การอ้างอิงแหล่งที่มาของข้อมูลในโครงงานแสดงถึงสิ่งใด?",
        options: ["ความไม่รู้", "การเคารพทรัพย์สินทางปัญญา", "การไม่มีความคิดของตัวเอง", "การลอกเลียนแบบ"],
        answer: 1
    },
    {
        category: "Project & Portfolio",
        question: "ข้อใดคือรูปแบบการเรียนรู้ตลอดชีวิต (Lifelong Learning)?",
        options: ["เรียนจบแล้วหยุดเลย", "การพัฒนาตนเองและเรียนรู้ทักษะใหม่อยู่เสมอ", "รอให้บริษัทส่งไปอบรม", "อ่านหนังสือแค่ช่วงสอบ"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('question-area').style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    const questionObj = quizData[currentQuestion];
    const container = document.getElementById('question-container');
    const badge = document.getElementById('category-badge');
    const numDisplay = document.getElementById('current-question-num');
    const progressBar = document.getElementById('progress');

    // Update Header Info
    badge.textContent = questionObj.category;
    numDisplay.textContent = currentQuestion + 1;
    progressBar.style.width = `${((currentQuestion) / quizData.length) * 100}%`;

    // Render Question Card
    let optionsHtml = '';
    questionObj.options.forEach((option, index) => {
        optionsHtml += `<div class="option-btn" onclick="checkAnswer(${index}, this)">${option}</div>`;
    });

    container.innerHTML = `
        <div class="question-card active">
            <h2 class="question-text">${questionObj.question}</h2>
            <div class="options-grid">
                ${optionsHtml}
            </div>
        </div>
    `;
}

function checkAnswer(selectedIndex, btnElement) {
    // Prevent multiple clicks
    if (document.querySelector('.option-btn.selected')) return;

    const correctIndex = quizData[currentQuestion].answer;

    // Highlight Selection
    btnElement.classList.add('selected');

    if (selectedIndex === correctIndex) {
        btnElement.style.borderColor = '#10B981'; // Green
        btnElement.style.background = 'rgba(16, 185, 129, 0.2)';
        score++;
    } else {
        btnElement.style.borderColor = '#EF4444'; // Red
        btnElement.style.background = 'rgba(239, 68, 68, 0.2)';

        // Show correct answer
        const allOptions = document.querySelectorAll('.option-btn');
        allOptions[correctIndex].style.borderColor = '#10B981';
        allOptions[correctIndex].style.background = 'rgba(16, 185, 129, 0.2)';
    }

    // Delay move to next question
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            renderQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    document.getElementById('question-area').style.display = 'none';
    document.getElementById('results-screen').style.display = 'block';

    document.getElementById('final-score').textContent = `${score} / ${quizData.length}`;

    let feedback = "";
    const percentage = (score / quizData.length) * 100;

    if (percentage >= 80) {
        feedback = "สุดยอด! คุณมีความพร้อมสำหรับอนาคตอย่างเต็มเปี่ยม";
    } else if (percentage >= 60) {
        feedback = "ทำได้ดีมาก! พัฒนาอีกนิดคุณจะเชี่ยวชาญแน่นอน";
    } else {
        feedback = "ไม่ต้องเสียใจ! การเรียนรู้ไม่มีที่สิ้นสุด กลับไปทบทวนบทเรียนแล้วลองใหม่นะ";
    }

    document.getElementById('feedback-text').textContent = feedback;
}
