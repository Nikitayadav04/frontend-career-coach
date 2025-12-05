// NAV TOGGLE FOR MOBILE
const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.nav');
if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

// SIMPLE LOGIN / SIGNUP HANDLERS (FRONTEND ONLY – NO BACKEND)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Demo only: In real project, connect this to backend authentication.');
    });
}

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Demo only: Account created (frontend). Add backend logic for real app.');
    });
}

// RESUME GENERATOR
const generateBtn = document.getElementById('generateResume');
const resumePreview = document.getElementById('resumePreview');
const copyResumeBtn = document.getElementById('copyResume');

if (generateBtn && resumePreview) {
    generateBtn.addEventListener('click', () => {
        const name = document.getElementById('resName').value.trim();
        const title = document.getElementById('resTitle').value.trim();
        const email = document.getElementById('resEmail').value.trim();
        const phone = document.getElementById('resPhone').value.trim();
        const summary = document.getElementById('resSummary').value.trim();
        const skills = document.getElementById('resSkills').value.trim();
        const projects = document.getElementById('resProjects').value.trim();
        const education = document.getElementById('resEducation').value.trim();

        if (!name) {
            alert('Please enter your name.');
            return;
        }

        const projectsList = projects
            ? projects.split('\n').map(p => `<li>${p}</li>`).join('')
            : '';

        const skillsList = skills
            ? skills.split(',').map(s => `<span>• ${s.trim()}</span>`).join('<br>')
            : '';

        resumePreview.innerHTML = `
            <h2>${name}</h2>
            <p>${title || ''}</p>
            <p><strong>Email:</strong> ${email || '-'} | <strong>Phone:</strong> ${phone || '-'}</p>
            <hr>
            ${summary ? `<h3>Summary</h3><p>${summary}</p>` : ''}
            ${skills ? `<h3>Skills</h3><p>${skillsList}</p>` : ''}
            ${projects ? `<h3>Projects</h3><ul>${projectsList}</ul>` : ''}
            ${education ? `<h3>Education</h3><p>${education}</p>` : ''}
        `;
    });
}

if (copyResumeBtn && resumePreview) {
    copyResumeBtn.addEventListener('click', async () => {
        const text = resumePreview.innerText;
        if (!text || text.includes('Fill the form')) {
            alert('Generate the resume first.');
            return;
        }
        try {
            await navigator.clipboard.writeText(text);
            alert('Resume text copied to clipboard.');
        } catch {
            alert('Unable to copy. Select and copy manually.');
        }
    });
}

// CAREERS FILTER
const filterButtons = document.querySelectorAll('.filter-btn');
const careerCards = document.querySelectorAll('.career-card');

if (filterButtons.length && careerCards.length) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            careerCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || filter === category) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// QUIZ LOGIC
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');

if (quizForm && quizResult) {
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let total = 0;
        let answeredAll = true;

        for (let i = 1; i <= 5; i++) {
            const selected = quizForm.querySelector(`input[name="q${i}"]:checked`);
            if (!selected) {
                answeredAll = false;
                break;
            }
            total += Number(selected.value);
        }

        if (!answeredAll) {
            quizResult.classList.remove('hidden');
            quizResult.innerHTML = `<span class="text-danger">Please answer all questions.</span>`;
            return;
        }

        let message = '';
        if (total >= 8) {
            message = `
                <strong>Strong match!</strong><br>
                Your answers show high alignment with a Software Developer role.
                You enjoy logical problem-solving, are okay with debugging, and open
                to learning new tech. Start with DSA + one language and build projects.
            `;
        } else if (total >= 5) {
            message = `
                <strong>Possible match.</strong><br>
                You have some interest in software development, but also other strengths.
                Try building 1–2 small projects and explore roles like Business Analyst,
                Product Manager, or UI/UX Designer in parallel.
            `;
        } else {
            message = `
                <strong>Not the best fit.</strong><br>
                Software Development may not excite you daily. Consider exploring
                roles such as UI/UX Design, Digital Marketing, Product Management,
                or Entrepreneurship where problem-solving is more creative or people-oriented.
            `;
        }

        quizResult.classList.remove('hidden');
        quizResult.innerHTML = message;
    });
}
