// ==================== FIXED & COMPLETE cv.js ====================

let cvData = {
    personal: { name: "", title: "", phone: "", email: "", location: "", linkedin: "", summary: "", photo: "" },
    education: [],
    experience: [],
    skills: [],
    projects: []
};

let currentTemplate = 1;
let accentColor = "#0d6efd";

// ====================== MAIN RENDER ======================
function renderCV() {
    const content = document.getElementById("cvContent");
    let html = "";
    const hasPhoto = cvData.personal.photo;

    const nameHTML     = cvData.personal.name     || "Your Name";
    const titleHTML    = cvData.personal.title    || "Professional Title";
    const phoneHTML    = cvData.personal.phone    ? `<span>${cvData.personal.phone}</span>` : "";
    const emailHTML    = cvData.personal.email    ? `<span>${cvData.personal.email}</span>` : "";
    const locationHTML = cvData.personal.location ? `<span>${cvData.personal.location}</span>` : "";
    const linkedinHTML = cvData.personal.linkedin ? `<a href="${cvData.personal.linkedin}" target="_blank">${cvData.personal.linkedin.replace(/^https?:\/\//, '')}</a>` : "";

    const photoHTML = hasPhoto 
        ? `<img src="${cvData.personal.photo}" class="photo-preview" alt="Profile Photo">` 
        : '';

    // Template layouts (your original code)
    if (currentTemplate === 1) {
        html = `
            <div class="cv-header">
                ${photoHTML}
                <h1>${nameHTML}</h1>
                <p class="title">${titleHTML}</p>
                <div class="contact mt-2 small">
                    ${[phoneHTML, emailHTML, locationHTML].filter(Boolean).join(" • ")}
                    ${linkedinHTML ? `<br>${linkedinHTML}` : ''}
                </div>
            </div>
            ${renderSummary()} ${renderExperienceSection()} ${renderEducationSection()} ${renderSkillsSection()} ${renderProjectsSection()}
        `;
    }
    else if (currentTemplate === 2) {
        html = `
            <div class="sidebar">
                ${photoHTML}
                <h2>${nameHTML}</h2>
                <p class="title">${titleHTML}</p>
                <div class="contact small mt-4">
                    ${phoneHTML    ? `<div><i class="fas fa-phone"></i> ${phoneHTML}</div>`    : ''}
                    ${emailHTML    ? `<div><i class="fas fa-envelope"></i> ${emailHTML}</div>` : ''}
                    ${locationHTML ? `<div><i class="fas fa-map-marker-alt"></i> ${locationHTML}</div>` : ''}
                    ${linkedinHTML ? `<div><i class="fab fa-linkedin"></i> ${linkedinHTML}</div>` : ''}
                </div>
            </div>
            <div class="main-content">
                ${renderSummary()} ${renderExperienceSection(true)} ${renderEducationSection(true)} ${renderSkillsSection()} ${renderProjectsSection()}
            </div>
        `;
    }
    else if (currentTemplate === 3) {
        html = `
            <div class="left-column">
                ${photoHTML}
                <h2 class="mt-4">${nameHTML}</h2>
                <p class="title">${titleHTML}</p>
                <div class="contact small mt-4">
                    ${phoneHTML    ? `<div><i class="fas fa-phone"></i> ${phoneHTML}</div>`    : ''}
                    ${emailHTML    ? `<div><i class="fas fa-envelope"></i> ${emailHTML}</div>` : ''}
                    ${locationHTML ? `<div><i class="fas fa-map-marker-alt"></i> ${locationHTML}</div>` : ''}
                    ${linkedinHTML ? `<div><i class="fab fa-linkedin"></i> ${linkedinHTML}</div>` : ''}
                </div>
            </div>
            <div class="right-column">
                ${renderSummary()} ${renderExperienceSection()} ${renderEducationSection()} ${renderSkillsSection()} ${renderProjectsSection()}
            </div>
        `;
    }
    else if (currentTemplate === 4) {
        html = `
            <div class="cv-header text-center">
                ${photoHTML}
                <h1 class="mt-3">${nameHTML}</h1>
                <p class="title lead">${titleHTML}</p>
                <div class="contact small mt-3">
                    ${[phoneHTML, emailHTML, locationHTML, linkedinHTML].filter(Boolean).join(" • ")}
                </div>
            </div>
            ${renderSummary()} ${renderExperienceSection()} ${renderEducationSection()} ${renderSkillsSection()} ${renderProjectsSection()}
        `;
    }
    else if (currentTemplate === 5) {
        html = `
            <div class="cv-header">
                <h1>${nameHTML}</h1>
                <p class="title">${titleHTML}</p>
            </div>
            <div class="content px-4 py-5">
                <div class="contact small mb-4">
                    ${[phoneHTML, emailHTML, locationHTML, linkedinHTML].filter(Boolean).join(" • ")}
                </div>
                ${renderSummary()} ${renderExperienceSection()} ${renderEducationSection()} ${renderSkillsSection()} ${renderProjectsSection()}
            </div>
        `;
    }
    else if (currentTemplate === 6) {
        html = `
            <div class="sidebar">
                ${photoHTML}
                <h2 class="mt-4 text-center">${nameHTML}</h2>
                <p class="title text-center">${titleHTML}</p>
                <div class="contact small mt-4">
                    ${phoneHTML    ? `<div><i class="fas fa-phone"></i> ${phoneHTML}</div>`    : ''}
                    ${emailHTML    ? `<div><i class="fas fa-envelope"></i> ${emailHTML}</div>` : ''}
                    ${locationHTML ? `<div><i class="fas fa-map-marker-alt"></i> ${locationHTML}</div>` : ''}
                    ${linkedinHTML ? `<div><i class="fab fa-linkedin"></i> ${linkedinHTML}</div>` : ''}
                </div>
            </div>
            <div class="main">
                ${renderSummary()} ${renderExperienceSection(true,true)} ${renderEducationSection(true,true)} ${renderSkillsSection()} ${renderProjectsSection()}
            </div>
        `;
    }

    content.innerHTML = html;
    document.getElementById("cvPreview").style.setProperty('--accent-color', accentColor);
}

function renderSummary() {
    return cvData.personal.summary ? `
        <div class="mt-4">
            <h2 class="section-title">Professional Summary</h2>
            <p>${cvData.personal.summary}</p>
        </div>` : '';
}

// Helper sections (same as before)
function renderExperienceSection(timeline = false, withIcon = false) {
    if (!cvData.experience.length) return '';
    return `
        <div class="mt-5">
            <h2 class="section-title">${withIcon ? '<i class="fas fa-briefcase me-2"></i>' : ''}Experience</h2>
            ${cvData.experience.map(exp => `
                <div class="job ${timeline ? 'timeline-item' : ''}">
                    <div class="d-flex justify-content-between align-items-baseline">
                        <strong class="job-title">${exp.title}</strong>
                        <span class="date">${exp.start} – ${exp.end}</span>
                    </div>
                    <div class="company">${exp.company}</div>
                    <div class="mt-2">${exp.desc.replace(/\n/g, '<br>')}</div>
                </div>
            `).join('')}
        </div>`;
}

function renderEducationSection(timeline = false, withIcon = false) {
    if (!cvData.education.length) return '';
    return `
        <div class="mt-5">
            <h2 class="section-title">${withIcon ? '<i class="fas fa-graduation-cap me-2"></i>' : ''}Education</h2>
            ${cvData.education.map(edu => `
                <div class="edu-item ${timeline ? 'timeline-item' : ''}">
                    <div class="d-flex justify-content-between align-items-baseline">
                        <strong>${edu.degree}</strong>
                        <span class="date">${edu.start} – ${edu.end}</span>
                    </div>
                    <div>${edu.school}</div>
                </div>
            `).join('')}
        </div>`;
}

function renderSkillsSection() {
    if (!cvData.skills.length) return '';
    return `
        <div class="mt-5">
            <h2 class="section-title">Skills</h2>
            <div class="skills-tags">
                ${cvData.skills.map(skill => `<span>${skill}</span>`).join('')}
            </div>
        </div>`;
}

function renderProjectsSection() {
    if (!cvData.projects.length) return '';
    return `
        <div class="mt-5">
            <h2 class="section-title">Projects</h2>
            ${cvData.projects.map(proj => `
                <div class="project-item">
                    <strong>${proj.title}</strong>
                    ${proj.link ? ` <a href="${proj.link}" target="_blank" class="small ms-2">View Project</a>` : ''}
                    <p class="mt-2">${proj.desc}</p>
                </div>
            `).join('')}
        </div>`;
}

// ====================== ALL ADD / DELETE FUNCTIONS (NOW INCLUDED) ======================
function updatePersonal() {
    cvData.personal.name     = document.getElementById("name").value;
    cvData.personal.title    = document.getElementById("title").value;
    cvData.personal.phone    = document.getElementById("phone").value;
    cvData.personal.email    = document.getElementById("email").value;
    cvData.personal.location = document.getElementById("location").value;
    cvData.personal.linkedin = document.getElementById("linkedin").value;
    cvData.personal.summary  = document.getElementById("summary").value;
    renderCV();
}

function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(ev) {
            cvData.personal.photo = ev.target.result;
            renderCV();
        };
        reader.readAsDataURL(file);
    }
}

// Education
function addEducation() {
    const school = document.getElementById("school").value;
    const degree = document.getElementById("degree").value;
    const start  = document.getElementById("eduStart").value;
    const end    = document.getElementById("eduEnd").value;
    if (!school || !degree) return;
    cvData.education.push({school, degree, start, end});
    renderEducationList();
    renderCV();
}

function renderEducationList() {
    const list = document.getElementById("eduList");
    list.innerHTML = cvData.education.map((edu, i) => `
        <div class="border p-2 rounded mb-2 d-flex justify-content-between animate__animated animate__fadeIn">
            <div><strong>${edu.degree}</strong> – ${edu.school}</div>
            <button onclick="deleteEducation(${i})" class="btn btn-sm btn-danger"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
}

function deleteEducation(i) {
    cvData.education.splice(i, 1);
    renderEducationList();
    renderCV();
}

// Experience
function addExperience() {
    const title  = document.getElementById("jobTitle").value;
    const company = document.getElementById("company").value;
    const start  = document.getElementById("expStart").value;
    const end    = document.getElementById("expEnd").value;
    const desc   = document.getElementById("expDesc").value;
    if (!title || !company) return;
    cvData.experience.push({title, company, start, end, desc});
    renderExperienceList();
    renderCV();
}

function renderExperienceList() {
    const list = document.getElementById("expList");
    list.innerHTML = cvData.experience.map((exp, i) => `
        <div class="border p-2 rounded mb-2 animate__animated animate__fadeIn">
            <div class="d-flex justify-content-between"><strong>${exp.title} @ ${exp.company}</strong>
            <button onclick="deleteExperience(${i})" class="btn btn-sm btn-danger"><i class="fas fa-trash"></i></button></div>
        </div>
    `).join('');
}

function deleteExperience(i) {
    cvData.experience.splice(i, 1);
    renderExperienceList();
    renderCV();
}

// Skills
function addSkill() {
    const skill = document.getElementById("skillInput").value.trim();
    if (!skill || cvData.skills.includes(skill)) return;
    cvData.skills.push(skill);
    renderSkills();
    renderCV();
}

function renderSkills() {
    const container = document.getElementById("skillsList");
    container.innerHTML = cvData.skills.map((skill, i) => `
        <span class="badge bg-primary fs-6 animate__animated animate__fadeIn" onclick="deleteSkill(${i})" style="cursor:pointer">
            ${skill} ×
        </span>
    `).join('');
}

function deleteSkill(i) {
    cvData.skills.splice(i, 1);
    renderSkills();
    renderCV();
}

// Projects
function addProject() {
    const title = document.getElementById("projTitle").value;
    const link  = document.getElementById("projLink").value;
    const desc  = document.getElementById("projDesc").value;
    if (!title) return;
    cvData.projects.push({title, link, desc});
    renderProjects();
    renderCV();
}

function renderProjects() {
    const list = document.getElementById("projectList");
    list.innerHTML = cvData.projects.map((p, i) => `
        <div class="border p-2 rounded mb-2 animate__animated animate__fadeIn">
            <strong>${p.title}</strong> ${p.link ? `<a href="${p.link}" target="_blank">Link</a>` : ''}
            <button onclick="deleteProject(${i})" class="btn btn-sm btn-danger float-end"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
}

function deleteProject(i) {
    cvData.projects.splice(i, 1);
    renderProjects();
    renderCV();
}

// Template & Color
function switchTemplate(n) {
    currentTemplate = n;
    const preview = document.getElementById("cvPreview");
    preview.className = "cv-paper template-" + n;
    renderCV();
}

function updateAccentColor(color) {
    accentColor = color;
    renderCV();
}

// Exports (fixed background)
async function exportPDF() {
    const element = document.getElementById("cvPreview");
    element.style.background = "#ffffff";
    const canvas = await html2canvas(element, { scale: 3, useCORS: true, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "PNG", 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
    pdf.save("CV_Ahmad.pdf");
}

function exportWord() {
    const content = document.getElementById("cvContent").innerHTML;
    const style = `body {font-family:Calibri,Arial,sans-serif;margin:2cm;line-height:1.4;}
                   h1,h2 {color:${accentColor};} .section-title {border-bottom:2px solid ${accentColor};}
                   .skills-tags span {background:${accentColor};color:white;padding:6px 14px;border-radius:30px;}`;
    const fullHTML = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>CV</title><style>${style}</style></head><body>${content}</body></html>`;
    const blob = new Blob(['\ufeff' + fullHTML], {type: 'application/msword'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "CV_Ahmad.doc"; a.click();
    URL.revokeObjectURL(url);
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    // Sample data
    cvData.personal.name = "Ahmad Mirza";
    cvData.personal.title = "Senior Software Engineer";
    cvData.personal.phone = "03001234567";
    cvData.personal.email = "ahmad@example.com";
    cvData.personal.location = "Karachi, Pakistan";
    cvData.personal.summary = "Passionate developer...";

    cvData.skills = ["JavaScript", "React", "Node.js", "TypeScript", "Tailwind CSS", "MongoDB", "Git"];
    cvData.education = [{ school: "NED University", degree: "B.Sc. Computer Science", start: "2019", end: "2023" }];

    renderCV();
    renderEducationList();
    renderExperienceList();
    renderSkills();
    renderProjects();
});