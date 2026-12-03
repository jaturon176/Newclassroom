/**
 * Myclassroom Online Classroom Application Logic
 * Modern, Clean, Fluid, Real-Time Synchronized
 */

// Global State
let currentUser = null;
let activeLoginRole = 'teacher';
let activeNavView = 'dashboard';

// Realtime Cache Stores
let usersData = {};
let studentsData = {};
let coursesData = {};
let homeworkData = {};
let submissionsData = {};
let quizzesData = {};
let quizResultsData = {};
let announcementsData = {};

// Quiz Runner State
let activeQuizTimerInterval = null;
let activeQuizData = null;
let quizRemainingSeconds = 0;

// Dynamic Quiz Builder State
let quizQuestionsList = [];

/* -------------------------------------------------------------
   POPUP & NOTIFICATION HELPER ENGINE (SweetAlert2 Modern UI)
------------------------------------------------------------- */
function showPopupAlert(title, text = '', icon = 'info') {
  if (typeof Swal !== 'undefined') {
    return Swal.fire({
      title: title,
      text: text,
      icon: icon,
      confirmButtonText: 'ตกลง',
      confirmButtonColor: '#2563eb',
      customClass: { popup: 'swal2-popup' }
    });
  } else {
    alert(text ? `${title}\n${text}` : title);
  }
}

function showPopupSuccess(title, text = '') {
  return showPopupAlert(title, text, 'success');
}

function showPopupWarning(title, text = '') {
  return showPopupAlert(title, text, 'warning');
}

function showPopupError(title, text = '') {
  return showPopupAlert(title, text, 'error');
}

function showPopupConfirm(title, text = '', confirmText = 'ยืนยัน', icon = 'warning') {
  if (typeof Swal !== 'undefined') {
    return Swal.fire({
      title: title,
      text: text,
      icon: icon,
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      reverseButtons: true,
      customClass: { popup: 'swal2-popup' }
    }).then((result) => result.isConfirmed);
  } else {
    return Promise.resolve(confirm(text ? `${title}\n${text}` : title));
  }
}

/* -------------------------------------------------------------
   0. 3D CYBER MATRIX & PROGRAMMING DATA FLOW CANVAS ENGINE (HIGH PERFORMANCE)
------------------------------------------------------------- */
let cyberCanvasAnimId = null;
let isCyberCanvasActive = false;

function initCyberDataFlowCanvas() {
  const canvas = document.getElementById('cyber-matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 150);
  }, { passive: true });

  // Mouse cursor attraction with passive listener
  const mouse = { x: null, y: null, maxDist: 150 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  }, { passive: true });

  // Cyber Neon Colors Palette
  const neonColors = [
    { r: 56, g: 189, b: 248 },   // Vivid Cyan
    { r: 74, g: 222, b: 128 },   // Neon Green
    { r: 96, g: 165, b: 250 },   // Electric Sky Blue
    { r: 250, g: 204, b: 21 },   // Cyber Gold
    { r: 232, g: 121, b: 249 }   // Neon Violet
  ];

  // 1. Cyber Network Nodes (Optimized count for 60fps)
  const isMobile = window.innerWidth < 768;
  const nodeCount = isMobile ? 24 : Math.min(Math.floor((window.innerWidth * window.innerHeight) / 22000), 50);
  const nodes = [];

  for (let i = 0; i < nodeCount; i++) {
    const col = neonColors[i % neonColors.length];
    nodes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 1.8 + 1.2,
      color: col,
      pulse: Math.random() * Math.PI,
      pulseSpeed: Math.random() * 0.03 + 0.015
    });
  }

  // 2. Fiber-Optic Data Packet Pulses
  const packets = [];
  const maxPackets = isMobile ? 8 : 16;

  function spawnPacket(n1, n2) {
    if (packets.length >= maxPackets) return;
    packets.push({
      x1: n1.x,
      y1: n1.y,
      x2: n2.x,
      y2: n2.y,
      progress: 0,
      speed: Math.random() * 0.02 + 0.015,
      color: n1.color
    });
  }

  // 3. Floating Programming Code & Data Stream Tokens
  const codeSnippets = [
    "const classroom = new OnlineSystem();",
    "<code data-stream=\"active\" />",
    "async function syncFirebaseRealtime() {",
    "01001011 01110010 01110101 01101110 01101001",
    "Cloudinary.upload(compressedImage, { quality: 'auto' });",
    "if (student.quizScore >= passScore) { status = 'PASSED'; }",
    "import { realtimeDB, auth } from '@firebase/app';",
    "01010100 01100101 01100011 01101000 01101110",
    "git commit -m 'Release classroom v3.2' && git push",
    "SELECT student_id, name, score FROM exam_matrix;",
    "const token = await generateSecureAuthToken();",
    "while (connection.status === 'CONNECTED') { stream(); }",
    "11001010 10101100 01010101 11110000",
    "console.log('🚀 Realtime Classroom Ready 100%');",
    "01000011 01101111 01100100 01101001 01101110 01100111",
    "function gradeEvaluation(score, total) { return (score/total)*100; }",
    "{ status: 200, latency: '12ms', sync: 'LIVE' }",
    "addEventListener('DOMContentLoaded', () => initApp());",
    "<div class=\"live-education-platform\">",
    "return new Promise((resolve) => resolve({ connected: true }));"
  ];

  const floatingCodes = [];
  const codeCount = isMobile ? 8 : Math.min(Math.floor(window.innerWidth / 110), 16);

  for (let i = 0; i < codeCount; i++) {
    floatingCodes.push({
      text: codeSnippets[i % codeSnippets.length],
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vy: -(Math.random() * 0.4 + 0.3),
      alpha: Math.random() * 0.35 + 0.45,
      size: Math.floor(Math.random() * 2) + 12,
      color: neonColors[i % neonColors.length]
    });
  }

  function render() {
    if (!isCyberCanvasActive) return;

    const width = canvas.width;
    const height = canvas.height;

    // Check if login screen is active; if not, suspend loop to save 100% CPU
    const loginScreen = document.getElementById('login-screen');
    if (loginScreen && loginScreen.style.display === 'none') {
      isCyberCanvasActive = false;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // --- A. Draw & Update Floating Code Streams (Optimized without heavy shadowBlur) ---
    ctx.textBaseline = 'middle';
    for (let i = 0; i < floatingCodes.length; i++) {
      const fc = floatingCodes[i];
      fc.y += fc.vy;
      if (fc.y < -30) {
        fc.y = height + 30;
        fc.x = Math.random() * (width - 150) + 20;
        fc.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      }

      ctx.font = `600 ${fc.size}px 'Consolas', 'Fira Code', monospace`;
      ctx.fillStyle = `rgba(${fc.color.r}, ${fc.color.g}, ${fc.color.b}, ${fc.alpha})`;
      ctx.fillText(fc.text, fc.x, fc.y);
    }

    // --- B. Update & Draw Connected Cyber Network ---
    const connectionDist = 120;

    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];

      // Move node
      n1.x += n1.vx;
      n1.y += n1.vy;
      n1.pulse += n1.pulseSpeed;

      // Bounce boundaries
      if (n1.x < 0 || n1.x > width) n1.vx *= -1;
      if (n1.y < 0 || n1.y > height) n1.vy *= -1;

      // Mouse attraction & connection
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - n1.x;
        const dy = mouse.y - n1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.maxDist) {
          const force = (1 - dist / mouse.maxDist) * 0.02;
          n1.x += dx * force;
          n1.y += dy * force;

          const mAlpha = (1 - dist / mouse.maxDist) * 0.4;
          ctx.strokeStyle = `rgba(56, 189, 248, ${mAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Connect with nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDist) {
          const alpha = (1 - dist / connectionDist) * 0.28;
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();

          // Occasionally spawn a data packet
          if (Math.random() < 0.0015) {
            spawnPacket(n1, n2);
          }
        }
      }

      // Draw node circle
      const currentRadius = n1.radius + Math.sin(n1.pulse) * 0.5;
      ctx.fillStyle = `rgba(${n1.color.r}, ${n1.color.g}, ${n1.color.b}, 0.9)`;
      ctx.beginPath();
      ctx.arc(n1.x, n1.y, Math.max(currentRadius, 1), 0, Math.PI * 2);
      ctx.fill();
    }

    // --- C. Update & Draw Fiber-Optic Data Packets ---
    for (let k = packets.length - 1; k >= 0; k--) {
      const p = packets[k];
      p.progress += p.speed;

      if (p.progress >= 1) {
        packets.splice(k, 1);
        continue;
      }

      const currX = p.x1 + (p.x2 - p.x1) * p.progress;
      const currY = p.y1 + (p.y2 - p.y1) * p.progress;

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(currX, currY, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    cyberCanvasAnimId = requestAnimationFrame(render);
  }

  window.startCyberCanvas = function() {
    if (isCyberCanvasActive) return;
    const loginScreen = document.getElementById('login-screen');
    if (loginScreen && loginScreen.style.display === 'none') return;
    isCyberCanvasActive = true;
    cyberCanvasAnimId = requestAnimationFrame(render);
  };

  window.stopCyberCanvas = function() {
    isCyberCanvasActive = false;
    if (cyberCanvasAnimId) {
      cancelAnimationFrame(cyberCanvasAnimId);
      cyberCanvasAnimId = null;
    }
  };

  window.startCyberCanvas();
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  console.log("Krunoii Classroom application starting...");
  
  // Recover local client cache (ag_homework) for instant offline startup
  try {
    const cachedHw = localStorage.getItem('ag_homework');
    if (cachedHw) {
      homeworkData = JSON.parse(cachedHw);
    }
  } catch (e) {
    console.warn("Failed reading ag_homework from localStorage:", e);
  }

  initCyberDataFlowCanvas();
  initRealtimeSync();
  checkSavedSession();
  
  // Initialize default quiz question builder with 1 question
  addQuizQuestionItem();
});

/* -------------------------------------------------------------
   1. REALTIME SYNCHRONIZATION & SEEDING (DEBOUNCED & BATCHED)
------------------------------------------------------------- */
let renderDebounceTimers = {};
function scheduleViewRender(viewName, delay = 50) {
  if (renderDebounceTimers[viewName]) {
    clearTimeout(renderDebounceTimers[viewName]);
  }
  renderDebounceTimers[viewName] = setTimeout(() => {
    if (viewName === 'dashboard' || activeNavView === 'dashboard') {
      updateDashboardStats();
      renderDashboardHomeworkSummary();
      renderDashboardQuizSummary();
    }
    if (activeNavView === viewName) {
      if (viewName === 'students') renderStudentsTable();
      if (viewName === 'courses') renderCoursesList();
      if (viewName === 'quizzes') renderQuizzesList();
      if (viewName === 'reports') renderScoreReports();
      if (viewName === 'users') renderUsersTable();
    }
  }, delay);
}

function initRealtimeSync() {
  if (typeof listenToData !== 'function') return;

  // Listen to Users
  listenToData('users', (data) => {
    usersData = data || {};
    populateTeacherDropdowns();
    checkInitialSeedNeeded();
    scheduleViewRender('users');
  });

  // Listen to Students Roster
  listenToData('students', (data) => {
    studentsData = data || {};
    updateClassFilterDropdowns();
    scheduleViewRender('students');
    scheduleViewRender('dashboard');
    scheduleViewRender('reports');
  });

  // Listen to Courses
  listenToData('courses', (data) => {
    coursesData = data || {};
    updateCourseDropdowns();
    scheduleViewRender('courses');
    scheduleViewRender('dashboard');
    scheduleViewRender('reports');
  });

  // Listen to Homework (Primary Firebase node + Local Client Cache)
  listenToData('homework', (data) => {
    homeworkData = data || {};
    try {
      localStorage.setItem('ag_homework', JSON.stringify(homeworkData));
    } catch (e) {}
    scheduleViewRender('courses');
    scheduleViewRender('dashboard');
    scheduleViewRender('reports');
  });

  // Listen to Homework Submissions
  listenToData('homework_submissions', (data) => {
    submissionsData = data || {};
    scheduleViewRender('courses');
    scheduleViewRender('dashboard');
    scheduleViewRender('reports');
  });

  // Listen to Quizzes
  listenToData('quizzes', (data) => {
    quizzesData = data || {};
    scheduleViewRender('quizzes');
    scheduleViewRender('dashboard');
    scheduleViewRender('reports');
  });

  // Listen to Quiz Results
  listenToData('quiz_results', (data) => {
    quizResultsData = data || {};
    scheduleViewRender('quizzes');
    scheduleViewRender('reports');
  });

  // Listen to Announcements
  listenToData('announcements', (data) => {
    announcementsData = data || {};
    renderAnnouncements();
  });
}

/**
 * Seed initial database records if empty
 */
function checkInitialSeedNeeded() {
  // Always ensure admin user exists in DB with admin56 password
  if (!usersData['admin'] || usersData['admin'].password !== 'admin56') {
    saveData('users/admin', {
      username: "admin",
      name: "ผู้ดูแลระบบ (Admin)",
      password: "admin56",
      role: "admin"
    });
  }

  if (Object.keys(usersData).length === 0) {
    console.log("Seeding default initial users and system data...");
    
    // Seed default Admin & Teacher
    const initialUsers = {
      "admin": { username: "admin", name: "ผู้ดูแลระบบ (Admin)", password: "admin56", role: "admin" },
      "0812345678": { username: "0812345678", name: "คุณครูสมศักดิ์ รักเรียน", password: "123456", role: "teacher" }
    };
    
    // Seed sample Announcement
    const initialAnnounce = {
      title: "ยินดีต้อนรับสู่ระบบห้องเรียนออนไลน์ Krunoii Classroom",
      content: "ขอให้นักเรียนทุกคนเข้าตรวจสอบรายวิชา การบ้าน และแบบทดสอบล่าสุดผ่านหน้าแดชบอร์ด ข้อมูลทุกอย่างจะอัปเดตสดแบบ Real-Time",
      updatedAt: new Date().toISOString()
    };

    saveData('users', initialUsers);
    saveData('announcements', initialAnnounce);
    saveData('_system_seeded', true);
  }
}


/* -------------------------------------------------------------
   2. AUTHENTICATION & LOGIN LOGIC (Unified Single Sign-On)
------------------------------------------------------------- */
function switchLoginRole(role) {
  // Kept for backward compatibility
  activeLoginRole = role;
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  if (!username || !password) {
    showPopupWarning("กรุณากรอกข้อมูล", "กรุณากรอกชื่อผู้ใช้และรหัสผ่านให้ครบถ้วน");
    return;
  }

  let foundUser = null;

  // 1. Embedded hardcoded Admin credentials check (for instant guaranteed login)
  if (username.toLowerCase() === 'admin' && (password === 'admin56' || password === 'admin123' || password === 'admin')) {
    foundUser = {
      username: "admin",
      name: "ผู้ดูแลระบบ (Admin)",
      password: "admin56",
      role: "admin"
    };
    saveData('users/admin', foundUser);
  }

  // 2. Direct key match in usersData (Teacher, Admin, or Student)
  if (!foundUser && usersData[username]) {
    const u = usersData[username];
    if (u.password === password || (u.role === 'student' && (u.studentId === password || password === username))) {
      foundUser = u;
    }
  }

  // 3. Search by username or studentId across all usersData
  if (!foundUser) {
    const matchedKey = Object.keys(usersData).find(k => {
      const u = usersData[k];
      return (u.username === username || u.studentId === username || k === username) && 
             (u.password === password || (u.role === 'student' && password === username));
    });
    if (matchedKey) {
      foundUser = usersData[matchedKey];
    }
  }

  // 4. Check in studentsData (Auto Student ID Login)
  if (!foundUser) {
    const std = studentsData[username] || Object.values(studentsData).find(s => s.studentId === username);
    if (std && (password === std.studentId || password === username)) {
      foundUser = {
        username: std.studentId,
        password: std.studentId,
        name: std.name,
        role: 'student',
        studentId: std.studentId,
        classLevel: std.classLevel
      };
      saveData(`users/${std.studentId}`, foundUser);
    }
  }

  if (foundUser) {
    currentUser = foundUser;
    sessionStorage.setItem('myclassroom_user', JSON.stringify(currentUser));
    showAppScreen();
    logActivity(`ผู้ใช้งาน ${currentUser.name} เข้าสู่ระบบแล้ว`);
  } else {
    showPopupError("เข้าสู่ระบบไม่สำเร็จ", "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง (สำหรับนักเรียนให้ใช้รหัสประจำตัวเป็นทั้งชื่อผู้ใช้และรหัสผ่าน)");
  }
}

function checkSavedSession() {
  const saved = sessionStorage.getItem('myclassroom_user');
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
      showAppScreen();
    } catch (e) {
      sessionStorage.removeItem('myclassroom_user');
    }
  }
}

function handleLogout() {
  showPopupConfirm("ยืนยันออกจากระบบ", "คุณต้องการออกจากระบบ Krunoii Classroom ใช่หรือไม่?", "ออกจากระบบ", "warning").then((confirmed) => {
    if (confirmed) {
      currentUser = null;
      sessionStorage.removeItem('myclassroom_user');
      document.body.classList.remove('role-student', 'role-teacher');
      document.getElementById('app-screen').style.display = 'none';
      document.getElementById('login-screen').style.display = 'flex';
      if (typeof window.startCyberCanvas === 'function') {
        window.startCyberCanvas();
      }
      showPopupSuccess("ออกจากระบบเรียบร้อย", "ขอบคุณที่ใช้งานระบบ Krunoii Classroom");
    }
  });
}

function showAppScreen() {
  // Stop login canvas loop to save 100% CPU/GPU while using the app
  if (typeof window.stopCyberCanvas === 'function') {
    window.stopCyberCanvas();
  }

  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app-screen').style.display = 'flex';

  const isStudent = currentUser && currentUser.role === 'student';
  document.body.classList.toggle('role-student', isStudent);
  document.body.classList.toggle('role-teacher', !isStudent);

  // Set user profile in sidebar
  document.getElementById('sidebar-user-name').innerText = currentUser.name;
  document.getElementById('sidebar-user-avatar').innerText = currentUser.name.charAt(0);
  
  let roleText = "ครูผู้สอน";
  if (currentUser.role === 'admin') roleText = "ผู้ดูแลระบบ";
  if (currentUser.role === 'student') roleText = `นักเรียน (${currentUser.classLevel || 'เรียน'})`;
  document.getElementById('sidebar-user-role').innerText = roleText;

  // Toggle role-specific controls
  const teacherElements = document.querySelectorAll('.teacher-only');
  teacherElements.forEach(el => {
    if (isStudent) {
      el.style.setProperty('display', 'none', 'important');
    } else {
      if (el.classList.contains('nav-item')) {
        el.style.display = 'flex';
      } else if (el.tagName === 'BUTTON' || el.classList.contains('btn')) {
        el.style.display = 'inline-flex';
      } else {
        el.style.display = 'flex';
      }
    }
  });

  // Default view
  switchNav('dashboard');
}

function togglePasswordVisibility(inputId, buttonEl) {
  const input = document.getElementById(inputId);
  const icon = buttonEl.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fa-solid fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fa-solid fa-eye';
  }
}


/* -------------------------------------------------------------
   3. NAVIGATION & VIEW SWITCHING
------------------------------------------------------------- */
function switchNav(viewName) {
  // Security permission guard for students: allowed dashboard, courses, quizzes, rpg, quizarena
  if (currentUser && currentUser.role === 'student') {
    const studentAllowedViews = ['dashboard', 'courses', 'quizzes', 'rpg', 'quizarena'];
    if (!studentAllowedViews.includes(viewName)) {
      viewName = 'dashboard';
    }
  }

  if (activeNavView === 'rpg' && viewName !== 'rpg' && typeof window.onLeaveRpgGameView === 'function') {
    window.onLeaveRpgGameView();
  }
  if (activeNavView === 'quizarena' && viewName !== 'quizarena' && typeof window.onLeaveQuizArenaView === 'function') {
    window.onLeaveQuizArenaView();
  }

  activeNavView = viewName;
  
  // Update sidebar active link
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  const navBtn = document.getElementById(`nav-${viewName}`);
  if (navBtn) navBtn.classList.add('active');

  // Hide all views, show selected
  document.querySelectorAll('.app-view').forEach(view => view.style.display = 'none');
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.style.display = 'block';

  // Page title mapping
  const titleMap = {
    dashboard: "แดชบอร์ดภาพรวมระบบ",
    students: "รายชื่อนักเรียนในระบบ",
    courses: "รายวิชาและการบ้าน",
    quizzes: "คลังแบบทดสอบและข้อสอบ",
    rpg: "โลกผจญภัย 2D MMORPG เก็บเลเวล",
    quizarena: "เกมตอบคำถาม Quiz Show (สไตล์ทาทูก้า / คาฮูท)",
    reports: "สรุปรายงานคะแนนเก็บและคะแนนสอบ",
    users: "จัดการผู้ใช้งานในระบบ"
  };
  document.getElementById('page-title').innerText = titleMap[viewName] || "Myclassroom";

  // Trigger render functions for target view
  if (viewName === 'dashboard') updateDashboardStats();
  if (viewName === 'students') renderStudentsTable();
  if (viewName === 'courses') renderCoursesList();
  if (viewName === 'quizzes') renderQuizzesList();
  if (viewName === 'rpg' && typeof window.onEnterRpgGameView === 'function') window.onEnterRpgGameView();
  if (viewName === 'quizarena' && typeof window.onEnterQuizArenaView === 'function') window.onEnterQuizArenaView();
  if (viewName === 'reports') renderScoreReports();
  if (viewName === 'users') renderUsersTable();

  // Close sidebar on mobile
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar) sidebar.classList.remove('show', 'mobile-active');
  if (backdrop) backdrop.classList.remove('active');
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (!sidebar) return;
  const isShow = sidebar.classList.toggle('show');
  sidebar.classList.toggle('mobile-active', isShow);
  if (backdrop) backdrop.classList.toggle('active', isShow);
}


/* -------------------------------------------------------------
   4. DASHBOARD RENDERERS & STUDENT ELIGIBILITY FILTER
------------------------------------------------------------- */
function isStudentEligibleForCourse(studentClass, course) {
  if (!studentClass || !course) return true;
  const sClass = studentClass.trim().replace(/^"|"$/g, '');
  const sBase = sClass.includes('/') ? sClass.split('/')[0].trim() : sClass;

  if (!course.level || course.level === 'all') return true;
  const cLevel = course.level.trim().replace(/^"|"$/g, '');
  const cBase = cLevel.includes('/') ? cLevel.split('/')[0].trim() : cLevel;

  return cLevel === sClass || cLevel === sBase || sClass.startsWith(cLevel) || cLevel.startsWith(sBase);
}

function isStudentEligibleForHomework(studentClass, hw) {
  if (!studentClass || !hw) return true;
  const sClass = studentClass.trim().replace(/^"|"$/g, '');
  const sBase = sClass.includes('/') ? sClass.split('/')[0].trim() : sClass;

  // 1. Must belong to an existing course that matches student's grade level
  if (hw.courseId && coursesData[hw.courseId]) {
    const course = coursesData[hw.courseId];
    if (!isStudentEligibleForCourse(sClass, course)) {
      return false;
    }
  } else if (hw.courseId && !coursesData[hw.courseId]) {
    return false;
  } else if (!hw.courseId) {
    // If no courseId is attached, only allow if targets explicitly specified student's room
    const targets = hw.targetClasses || (hw.targetClass ? hw.targetClass.split(',').map(s => s.trim()) : ['all']);
    if (targets.includes('all')) return false;
  }

  // 2. Must match targetClasses
  const targets = hw.targetClasses || (hw.targetClass ? hw.targetClass.split(',').map(s => s.trim()) : ['all']);
  if (!targets.includes('all') && targets.length > 0) {
    const match = targets.some(t => {
      const cleanT = t.trim().replace(/^"|"$/g, '');
      return cleanT === sClass || cleanT === sBase || sClass.startsWith(cleanT);
    });
    if (!match) return false;
  }

  return true;
}

function isStudentEligibleForQuiz(studentClass, quiz) {
  if (!studentClass || !quiz) return true;
  const sClass = studentClass.trim().replace(/^"|"$/g, '');
  const sBase = sClass.includes('/') ? sClass.split('/')[0].trim() : sClass;

  // 1. Must belong to an existing course that matches student's grade level
  if (quiz.courseId && coursesData[quiz.courseId]) {
    const course = coursesData[quiz.courseId];
    if (!isStudentEligibleForCourse(sClass, course)) {
      return false;
    }
  } else if (quiz.courseId && !coursesData[quiz.courseId]) {
    return false;
  }

  // 2. Must match targetClasses
  const targets = quiz.targetClasses || (quiz.targetClass ? quiz.targetClass.split(',').map(s => s.trim()) : ['all']);
  if (!targets.includes('all') && targets.length > 0) {
    const match = targets.some(t => {
      const cleanT = t.trim().replace(/^"|"$/g, '');
      return cleanT === sClass || cleanT === sBase || sClass.startsWith(cleanT);
    });
    if (!match) return false;
  }

  return true;
}

function updateDashboardStats() {
  const isStudent = currentUser && currentUser.role === 'student';
  const studentClass = (currentUser && currentUser.classLevel) ? currentUser.classLevel.trim() : '';

  const studentCount = Object.keys(studentsData).length;
  const courseCount = Object.keys(coursesData).length;
  const quizCount = Object.keys(quizzesData).length;

  if (isStudent) {
    // Filter courses for this student's grade level
    const myCourseKeys = Object.keys(coursesData).filter(id => {
      return isStudentEligibleForCourse(studentClass, coursesData[id]);
    });

    // Filter homework for this student's grade level and target classes
    const myHwKeys = Object.keys(homeworkData).filter(id => {
      return isStudentEligibleForHomework(studentClass, homeworkData[id]);
    });

    // Filter quizzes for this student's grade level and target classes
    const myQuizKeys = Object.keys(quizzesData).filter(id => {
      return isStudentEligibleForQuiz(studentClass, quizzesData[id]);
    });

    document.getElementById('stat-students-count').innerText = studentClass || 'นักเรียน';
    const lbl1 = document.querySelector('#stat-students-count + .stat-label');
    if (lbl1) lbl1.innerText = 'ห้องเรียนของฉัน';

    document.getElementById('stat-courses-count').innerText = myCourseKeys.length;
    const lbl2 = document.querySelector('#stat-courses-count + .stat-label');
    if (lbl2) lbl2.innerText = 'รายวิชาของฉัน';

    document.getElementById('stat-homework-count').innerText = myHwKeys.length;
    const lbl3 = document.querySelector('#stat-homework-count + .stat-label');
    if (lbl3) lbl3.innerText = 'การบ้านห้องของฉัน';

    document.getElementById('stat-quizzes-count').innerText = myQuizKeys.length;
    const lbl4 = document.querySelector('#stat-quizzes-count + .stat-label');
    if (lbl4) lbl4.innerText = 'แบบทดสอบห้องของฉัน';
  } else {
    const homeworkCount = Object.keys(homeworkData).length;

    document.getElementById('stat-students-count').innerText = studentCount;
    const lbl1 = document.querySelector('#stat-students-count + .stat-label');
    if (lbl1) lbl1.innerText = 'นักเรียนในระบบ (คน)';

    document.getElementById('stat-courses-count').innerText = courseCount;
    const lbl2 = document.querySelector('#stat-courses-count + .stat-label');
    if (lbl2) lbl2.innerText = 'รายวิชาทั้งหมด';

    document.getElementById('stat-homework-count').innerText = homeworkCount;
    const lbl3 = document.querySelector('#stat-homework-count + .stat-label');
    if (lbl3) lbl3.innerText = 'การบ้านที่สั่งแล้ว';

    document.getElementById('stat-quizzes-count').innerText = quizCount;
    const lbl4 = document.querySelector('#stat-quizzes-count + .stat-label');
    if (lbl4) lbl4.innerText = 'แบบทดสอบที่สร้าง';
  }
}

function renderAnnouncements() {
  const heading = document.getElementById('announcement-heading');
  const body = document.getElementById('announcement-body');
  
  if (announcementsData.title) {
    heading.innerText = announcementsData.title;
    body.innerText = announcementsData.content;
  }
}

function openAnnouncementModal() {
  document.getElementById('announce-title').value = announcementsData.title || '';
  document.getElementById('announce-body').value = announcementsData.content || '';
  openModal('modal-announcement');
}

function saveAnnouncementForm(e) {
  e.preventDefault();
  const title = document.getElementById('announce-title').value.trim();
  const content = document.getElementById('announce-body').value.trim();

  saveData('announcements', {
    title,
    content,
    updatedAt: new Date().toISOString(),
    updatedBy: currentUser.name
  }).then(() => {
    closeModal('modal-announcement');
    showPopupSuccess("บันทึกประกาศสำเร็จ!", "ปรับปรุงประกาศข่าวสารห้องเรียนเรียบร้อยแล้ว");
    logActivity(`ปรับปรุงประกาศห้องเรียน: ${title}`);
  });
}

function renderDashboardHomeworkSummary() {
  const container = document.getElementById('dashboard-homework-summary');
  let hwKeys = Object.keys(homeworkData);
  const isStudent = currentUser && currentUser.role === 'student';
  const studentClass = (currentUser && currentUser.classLevel) ? currentUser.classLevel.trim() : '';

  if (isStudent) {
    hwKeys = hwKeys.filter(id => {
      return isStudentEligibleForHomework(studentClass, homeworkData[id]);
    });
  }

  if (hwKeys.length === 0) {
    container.innerHTML = `<p class="text-muted" style="text-align:center; padding:20px;">ยังไม่มีข้อมูลการบ้าน (หรือไม่มีงานที่มอบหมายให้ห้องของคุณ)</p>`;
    return;
  }

  let html = `<div style="display:flex; flex-direction:column; gap:12px;">`;
  hwKeys.slice(-2).reverse().forEach(id => {
    const hw = homeworkData[id];
    const course = coursesData[hw.courseId] || { code: 'วิชา', name: '' };
    const subs = submissionsData[id] ? Object.keys(submissionsData[id]).length : 0;

    let statusBadge = '';
    if (isStudent) {
      const mySub = (submissionsData[id] && currentUser.studentId) ? submissionsData[id][currentUser.studentId] : null;
      if (mySub) {
        statusBadge = `<span class="badge badge-green"><i class="fa-solid fa-check"></i> ส่งแล้ว (${mySub.score !== undefined ? mySub.score + ' คะแนน' : 'รอตรวจ'})</span>`;
      } else {
        statusBadge = `<button class="btn btn-sm btn-primary" onclick="switchNav('courses')"><i class="fa-solid fa-paper-plane"></i> ส่งงาน</button>`;
      }
    } else {
      statusBadge = `<span class="badge badge-blue">ส่งแล้ว ${subs} คน</span>`;
    }

    html += `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:#f8fafc; border-radius:12px; border:1px solid var(--border); flex-wrap:wrap; gap:8px;">
        <div>
          <div style="font-weight:700; color:#0f172a;">${hw.title}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">${course.code} ${course.name} | กำหนดส่ง: ${hw.dueDate}</div>
        </div>
        <div style="text-align:right;">
          ${statusBadge}
        </div>
      </div>
    `;
  });
  html += `</div>`;
  container.innerHTML = html;
}

function renderDashboardQuizSummary() {
  const container = document.getElementById('dashboard-quiz-summary');
  let qKeys = Object.keys(quizzesData);
  const isStudent = currentUser && currentUser.role === 'student';
  const studentClass = (currentUser && currentUser.classLevel) ? currentUser.classLevel.trim() : '';

  if (isStudent) {
    qKeys = qKeys.filter(id => {
      return isStudentEligibleForQuiz(studentClass, quizzesData[id]);
    });
  }

  if (qKeys.length === 0) {
    container.innerHTML = `<p class="text-muted" style="text-align:center; padding:20px;">ยังไม่มีแบบทดสอบ (หรือไม่มีแบบทดสอบสำหรับห้องของคุณ)</p>`;
    return;
  }

  let html = `<div style="display:flex; flex-direction:column; gap:12px;">`;
  qKeys.slice(-2).reverse().forEach(id => {
    const q = quizzesData[id];
    const course = coursesData[q.courseId] || { name: 'วิชา' };
    const doneCount = quizResultsData[id] ? Object.keys(quizResultsData[id]).length : 0;
    const isOpen = q.isOpen !== false;

    let badgeHtml = '';
    if (isStudent) {
      const myResult = (quizResultsData[id] && currentUser.studentId) ? quizResultsData[id][currentUser.studentId] : null;
      if (myResult) {
        if (myResult.isGraded === false || myResult.status === 'pending') {
          badgeHtml = `<span class="badge badge-amber" style="font-weight:700;"><i class="fa-solid fa-hourglass-half"></i> ส่งแล้ว (รอตรวจ)</span>`;
        } else {
          badgeHtml = `<span class="badge ${myResult.passed ? 'badge-green' : 'badge-red'}"><i class="${myResult.passed ? 'fa-solid fa-check' : 'fa-solid fa-xmark'}"></i> ทำแล้ว (${myResult.score}/${myResult.totalScore})</span>`;
        }
      } else if (isOpen) {
        badgeHtml = `<button class="btn btn-sm btn-primary" onclick="switchNav('quizzes')"><i class="fa-solid fa-play"></i> เริ่มสอบ</button>`;
      } else {
        badgeHtml = `<span class="badge badge-red" style="background:#fee2e2; color:#b91c1c; border:1px solid #fecdd3;"><i class="fa-solid fa-lock"></i> ปิดสอบ</span>`;
      }
    } else {
      badgeHtml = `
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
          <span class="badge ${isOpen ? 'badge-green' : 'badge-red'}" style="font-weight:700;">
            <i class="${isOpen ? 'fa-solid fa-circle-check' : 'fa-solid fa-lock'}"></i> ${isOpen ? 'เปิดสอบ' : 'ปิดสอบ'}
          </span>
          <span class="badge badge-blue">ทำแล้ว ${doneCount} คน</span>
        </div>
      `;
    }

    html += `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:#f8fafc; border-radius:12px; border:1px solid var(--border); flex-wrap:wrap; gap:8px;">
        <div>
          <div style="font-weight:700; color:#0f172a;">${q.title}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">${course.name} | ${q.type} ตัวเลือก | เวลา ${q.duration} นาที</div>
        </div>
        <div>
          ${badgeHtml}
        </div>
      </div>
    `;
  });
  html += `</div>`;
  container.innerHTML = html;
}

function logActivity(text) {
  const feed = document.getElementById('activity-feed');
  if (!feed) return;

  const item = document.createElement('div');
  item.className = 'activity-item';
  const nowStr = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  
  item.innerHTML = `
    <div class="activity-icon"><i class="fa-solid fa-bell"></i></div>
    <div>
      <div class="activity-text">${text}</div>
      <div class="activity-time">${nowStr} น.</div>
    </div>
  `;
  feed.insertBefore(item, feed.firstChild);

  // Keep only the latest 2 activity items
  while (feed.children.length > 2) {
    feed.removeChild(feed.lastChild);
  }
}


/* -------------------------------------------------------------
   5. STUDENT ROSTER & CSV IMPORT
------------------------------------------------------------- */
function updateClassFilterDropdowns() {
  const classSet = new Set();
  Object.values(studentsData).forEach(s => {
    if (s.classLevel && s.classLevel.trim()) {
      classSet.add(s.classLevel.trim().replace(/^"|"$/g, ''));
    }
  });

  const sortedClasses = Array.from(classSet).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));

  const stdFilter = document.getElementById('student-class-filter');
  const repFilter = document.getElementById('report-class-filter');

  // Find preferred default room: ม.1/1 first, or the first available room
  let defaultRoom = '';
  if (sortedClasses.includes('ม.1/1')) {
    defaultRoom = 'ม.1/1';
  } else if (sortedClasses.length > 0) {
    defaultRoom = sortedClasses[0];
  }

  let stdOptions = '';
  sortedClasses.forEach(c => {
    stdOptions += `<option value="${c}">ห้อง ${c}</option>`;
  });
  stdOptions += `<option value="all">-- แสดงทุกห้องเรียน (${sortedClasses.length} ห้อง) --</option>`;

  if (stdFilter) {
    const currentVal = stdFilter.value;
    stdFilter.innerHTML = stdOptions;
    if (currentVal && (sortedClasses.includes(currentVal) || currentVal === 'all')) {
      stdFilter.value = currentVal;
    } else if (defaultRoom) {
      stdFilter.value = defaultRoom;
    }
  }

  let repOptions = '';
  sortedClasses.forEach(c => {
    repOptions += `<option value="${c}">ห้อง ${c}</option>`;
  });
  repOptions += `<option value="all">-- แสดงทุกห้องเรียน (${sortedClasses.length} ห้อง) --</option>`;

  if (repFilter) {
    const currentVal = repFilter.value;
    repFilter.innerHTML = repOptions;
    if (currentVal && (sortedClasses.includes(currentVal) || currentVal === 'all')) {
      repFilter.value = currentVal;
    } else if (defaultRoom) {
      repFilter.value = defaultRoom;
    }
  }
}

function renderStudentsTable() {
  const tbody = document.getElementById('students-table-body');
  const summaryCard = document.getElementById('student-room-summary-card');
  const search = document.getElementById('student-search-input').value.toLowerCase().trim();
  const classFilter = document.getElementById('student-class-filter').value;

  const allStudents = Object.values(studentsData);
  if (allStudents.length === 0) {
    if (summaryCard) summaryCard.innerHTML = '';
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:36px;" class="text-muted"><i class="fa-solid fa-folder-open fa-2x" style="margin-bottom:8px; display:block; color:#94a3b8;"></i>ยังไม่มีข้อมูลนักเรียนในระบบ กรุณานำเข้าไฟล์ CSV หรือเพิ่มนักเรียนใหม่</td></tr>`;
    return;
  }

  // Filter students based on classroom and search
  const filteredStudents = allStudents.filter(std => {
    const cleanClass = (std.classLevel || '').trim().replace(/^"|"$/g, '');
    if (classFilter && classFilter !== 'all' && cleanClass !== classFilter) {
      return false;
    }
    if (search) {
      const searchStr = `${std.no || ''} ${std.studentId || ''} ${std.name || ''} ${std.classLevel || ''}`.toLowerCase();
      if (!searchStr.includes(search)) return false;
    }
    return true;
  });

  // Sort numerically by เลขที่ (no)
  filteredStudents.sort((a, b) => {
    const noA = parseInt(a.no) || 9999;
    const noB = parseInt(b.no) || 9999;
    if (noA !== noB) return noA - noB;
    return (a.studentId || '').localeCompare(b.studentId || '', 'th');
  });

  // Determine current room metadata
  let currentRoomTitle = classFilter && classFilter !== 'all' ? `ห้อง ${classFilter}` : `ทุกห้องเรียนทั้งหมด`;
  let advisors = new Set();
  filteredStudents.forEach(s => {
    if (s.advisor) advisors.add(s.advisor.trim().replace(/^"|"$/g, ''));
  });
  let advisorText = advisors.size > 0 ? Array.from(advisors).join(', ') : 'ยังไม่ระบุ';

  // Render Room Summary Card
  if (summaryCard) {
    summaryCard.innerHTML = `
      <div style="background:linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%); border:1px solid #bfdbfe; border-radius:14px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; box-shadow:0 2px 6px rgba(37,99,235,0.06);">
        <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
          <span class="badge badge-purple" style="font-size:0.95rem; padding:6px 14px; font-weight:800; border-radius:10px;">
            <i class="fa-solid fa-graduation-cap"></i> ${currentRoomTitle}
          </span>
          <div style="font-size:0.92rem; font-weight:700; color:#1e293b;">
            <i class="fa-solid fa-users" style="color:var(--primary);"></i> จำนวนนักเรียน: <span style="color:var(--primary);">${filteredStudents.length} คน</span>
          </div>
          <div style="font-size:0.9rem; color:#475569;">
            <i class="fa-solid fa-chalkboard-user" style="color:#0284c7;"></i> ครูที่ปรึกษา: <strong>${advisorText}</strong>
          </div>
        </div>
        <div style="font-size:0.82rem; color:#16a34a; font-weight:700; display:flex; align-items:center; gap:6px;">
          <i class="fa-solid fa-circle-check"></i> บัญชี Login ซิงค์อัตโนมัติ 100%
        </div>
      </div>
    `;
  }

  if (filteredStudents.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:36px;" class="text-muted"><i class="fa-solid fa-magnifying-glass fa-2x" style="margin-bottom:8px; display:block; color:#94a3b8;"></i>ไม่พบรายชื่อนักเรียนในห้องนี้ หรือไม่ตรงกับคำค้นหา</td></tr>`;
    return;
  }

  let html = '';
  filteredStudents.forEach(std => {
    const hasUserAccount = usersData[std.studentId] ? true : false;
    const accountBadge = hasUserAccount 
      ? `<span class="badge badge-green" style="padding:4px 10px; font-size:0.8rem;"><i class="fa-solid fa-circle-check"></i> พร้อมใช้งาน</span>`
      : `<span class="badge badge-yellow" style="padding:4px 10px; font-size:0.8rem;"><i class="fa-solid fa-clock"></i> รอดำเนินการ</span>`;

    const cleanAdvisor = (std.advisor || '-').trim().replace(/^"|"$/g, '');
    const cleanClass = (std.classLevel || '-').trim().replace(/^"|"$/g, '');

    html += `
      <tr style="transition:background 0.2s ease;">
        <td style="text-align:center; font-weight:800; color:#334155; font-size:0.95rem;">${std.no || '-'}</td>
        <td>
          <span style="font-family:monospace; font-size:0.95rem; font-weight:700; color:#1d4ed8; background:#eff6ff; padding:3px 8px; border-radius:6px; border:1px solid #bfdbfe;">
            ${std.studentId}
          </span>
        </td>
        <td>
          <div style="font-weight:700; color:#0f172a; font-size:0.95rem;">${std.name}</div>
        </td>
        <td style="text-align:center;">
          <span class="badge badge-purple" style="font-size:0.82rem; padding:3px 10px; font-weight:700;">
            ${cleanClass}
          </span>
        </td>
        <td style="color:#334155; font-size:0.9rem;">
          <i class="fa-solid fa-user-tie" style="color:#94a3b8; margin-right:4px;"></i> ${cleanAdvisor}
        </td>
        <td style="text-align:center;">${accountBadge}</td>
        <td class="teacher-only" style="text-align:center;">
          <button class="btn btn-sm btn-outline-danger" onclick="deleteStudent('${std.studentId}')" title="ลบข้อมูลนักเรียนคนนี้" style="padding:4px 8px; border-radius:8px;">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

function openBatchDeleteStudentsModal() {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์", "นักเรียนไม่มีสิทธิ์ดำเนินการนี้");
    return;
  }

  const allStudents = Object.values(studentsData);
  if (allStudents.length === 0) {
    showPopupWarning("ไม่พบข้อมูล", "ยังไม่มีรายชื่อนักเรียนในระบบให้ลบ");
    return;
  }

  // Count students per classroom
  const classCountMap = {};
  allStudents.forEach(s => {
    const c = (s.classLevel || 'ไม่ระบุห้อง').trim().replace(/^"|"$/g, '');
    classCountMap[c] = (classCountMap[c] || 0) + 1;
  });

  const sortedRooms = Object.keys(classCountMap).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));

  let optionsHtml = '';
  sortedRooms.forEach(room => {
    optionsHtml += `<option value="${room}">ห้อง ${room} (${classCountMap[room]} คน)</option>`;
  });
  optionsHtml += `<option value="ALL_CLASSES" style="color:#ef4444; font-weight:bold;">⚠️ ลบนักเรียนทั้งหมดทุกห้อง (${allStudents.length} คน)</option>`;

  Swal.fire({
    title: '<span style="font-weight:800; color:#0f172a;"><i class="fa-solid fa-trash-can" style="color:#ef4444;"></i> เลือกลบรายชื่อนักเรียน</span>',
    html: `
      <div style="text-align:left; font-size:0.95rem; color:#475569; margin-bottom:14px; line-height:1.5;">
        กรุณาเลือกห้องเรียนที่ต้องการลบข้อมูลนักเรียนและบัญชีผู้ใช้งานออกจากระบบ:
      </div>
      <select id="swal-batch-delete-class" class="swal2-select" style="width:100%; padding:10px 14px; font-weight:700; border-radius:10px; border:1.5px solid #cbd5e1; font-size:1rem; color:#0f172a; margin:0 0 14px 0;">
        ${optionsHtml}
      </select>
      <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:10px 14px; font-size:0.85rem; color:#991b1b; text-align:left;">
        <i class="fa-solid fa-triangle-exclamation"></i> <strong>คำเตือน:</strong> ข้อมูลนักเรียนและบัญชี Login ในห้องที่เลือกจะถูกลบออกจากฐานข้อมูลอย่างถาวร
      </div>
    `,
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#64748b',
    confirmButtonText: '<i class="fa-solid fa-trash-can"></i> ยืนยันการลบข้อมูล',
    cancelButtonText: 'ยกเลิก',
    preConfirm: () => {
      const selectedClass = document.getElementById('swal-batch-delete-class').value;
      if (!selectedClass) {
        Swal.showValidationMessage('กรุณาเลือกห้องเรียนที่ต้องการลบ');
        return false;
      }
      return selectedClass;
    }
  }).then((result) => {
    if (result.isConfirmed && result.value) {
      const targetRoom = result.value;
      const studentsToDelete = allStudents.filter(s => {
        if (targetRoom === 'ALL_CLASSES') return true;
        const c = (s.classLevel || 'ไม่ระบุห้อง').trim().replace(/^"|"$/g, '');
        return c === targetRoom;
      });

      if (studentsToDelete.length === 0) {
        showPopupWarning("ไม่พบข้อมูล", "ไม่พบนักเรียนในห้องที่เลือก");
        return;
      }

      // Execute batch deletion
      const deletePromises = [];
      studentsToDelete.forEach(s => {
        deletePromises.push(deleteData(`students/${s.studentId}`));
        deletePromises.push(deleteData(`users/${s.studentId}`));
      });

      Promise.all(deletePromises).then(() => {
        const roomNameText = targetRoom === 'ALL_CLASSES' ? 'ทุกห้องเรียน' : `ห้อง ${targetRoom}`;
        showPopupSuccess("ลบรายชื่อสำเร็จ!", `ลบข้อมูลนักเรียน ${roomNameText} จำนวน ${studentsToDelete.length} คน เรียบร้อยแล้ว`);
        logActivity(`ลบรายชื่อนักเรียน ${roomNameText} จำนวน ${studentsToDelete.length} คน`);
        
        // Auto refresh
        updateClassFilterDropdowns();
        renderStudentsTable();
      });
    }
  });
}

function openAddStudentModal() {
  document.getElementById('std-no').value = '';
  document.getElementById('std-id').value = '';
  document.getElementById('std-name').value = '';
  document.getElementById('std-class').value = '';
  populateTeacherDropdowns();
  openModal('modal-add-student');
}

function saveStudentForm(e) {
  e.preventDefault();
  const no = document.getElementById('std-no').value;
  const studentId = document.getElementById('std-id').value.trim();
  const name = document.getElementById('std-name').value.trim();
  const classLevel = document.getElementById('std-class').value.trim();
  const advisor = document.getElementById('std-advisor').value.trim();

  // Save student record
  saveData(`students/${studentId}`, {
    no,
    studentId,
    name,
    classLevel,
    advisor
  });

  // Auto-sync Student Login User Credential (Username & Password = Student ID)
  saveData(`users/${studentId}`, {
    username: studentId,
    password: studentId,
    name: name,
    role: 'student',
    studentId: studentId,
    classLevel: classLevel
  });

  closeModal('modal-add-student');
  showPopupSuccess("บันทึกข้อมูลสำเร็จ!", `เพิ่มนักเรียน ${name} (รหัส ${studentId}) เข้าสู่ระบบเรียบร้อยแล้ว`);
  logActivity(`เพิ่มนักเรียนใหม่: ${name} (รหัส ${studentId})`);
}

function deleteStudent(studentId) {
  showPopupConfirm("ยืนยันลบข้อมูลนักเรียน", `คุณต้องการลบข้อมูลนักเรียนรหัส ${studentId} ใช่หรือไม่?`, "ลบข้อมูล", "warning").then((confirmed) => {
    if (confirmed) {
      deleteData(`students/${studentId}`);
      deleteData(`users/${studentId}`);
      showPopupSuccess("ลบข้อมูลสำเร็จ", `ลบข้อมูลนักเรียนรหัส ${studentId} เรียบร้อยแล้ว`);
      logActivity(`ลบข้อมูลนักเรียนรหัส ${studentId}`);
    }
  });
}

function openImportCsvModal() {
  document.getElementById('csv-file-input').value = '';
  openModal('modal-import-csv');
}

function processCsvImport(e) {
  e.preventDefault();
  const fileInput = document.getElementById('csv-file-input');
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    const text = evt.target.result;
    parseAndImportCsvData(text);
  };
  reader.readAsText(file, 'UTF-8');
}

function parseAndImportCsvData(csvText) {
  // Normalize line endings
  const lines = csvText.split(/\r\n|\n|\r/);
  if (lines.length < 2) {
    showPopupWarning("ไม่พบข้อมูล", "ไฟล์ CSV ไม่มีข้อมูลเพียงพอ");
    return;
  }

  // Parse Headers
  const headers = lines[0].split(',').map(h => h.trim().replace(/^[\uFEFF]/, ''));
  
  // Required Header Names: เลขที่, รหัสประจำตัว, ชื่อ-สกุล, ระดับชั้น, ครูที่ปรึกษา
  const idxNo = headers.findIndex(h => h.includes('เลขที่'));
  const idxId = headers.findIndex(h => h.includes('รหัสประจำตัว') || h.includes('รหัส'));
  const idxName = headers.findIndex(h => h.includes('ชื่อ-สกุล') || h.includes('ชื่อ'));
  const idxClass = headers.findIndex(h => h.includes('ระดับชั้น') || h.includes('ชั้น'));
  const idxAdvisor = headers.findIndex(h => h.includes('ครูที่ปรึกษา') || h.includes('ครู'));

  if (idxId === -1 || idxName === -1) {
    showPopupError("รูปแบบไฟล์ไม่ถูกต้อง", "รูปแบบคอลัมน์ CSV ไม่ถูกต้อง กรุณาตรวจสอบหัวคอลัมน์: เลขที่, รหัสประจำตัว, ชื่อ-สกุล, ระดับชั้น, ครูที่ปรึกษา");
    return;
  }

  let importedCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const row = line.split(',').map(cell => cell.trim().replace(/^"(.*)"$/, '$1'));
    const studentId = row[idxId];
    const name = row[idxName];

    if (studentId && name) {
      const no = idxNo !== -1 ? row[idxNo] : i;
      const classLevel = idxClass !== -1 ? row[idxClass] : '';
      const advisor = idxAdvisor !== -1 ? row[idxAdvisor] : '';

      // Save Student
      saveData(`students/${studentId}`, {
        no,
        studentId,
        name,
        classLevel,
        advisor
      });

      // Auto-create Student User Account (Username = Student ID, Password = Student ID)
      saveData(`users/${studentId}`, {
        username: studentId,
        password: studentId,
        name: name,
        role: 'student',
        studentId: studentId,
        classLevel: classLevel
      });

      importedCount++;
    }
  }

  closeModal('modal-import-csv');
  showPopupSuccess("นำเข้าข้อมูลสำเร็จ!", `นำข้อมูลนักเรียนเข้าสู่ระบบสำเร็จจำนวน ${importedCount} รายการ!`);
  logActivity(`นำเข้าข้อมูลนักเรียนด้วย CSV จำนวน ${importedCount} คน`);
}


/* -------------------------------------------------------------
   6. COURSES & HOMEWORK MANAGEMENT
------------------------------------------------------------- */
function populateTeacherDropdowns() {
  const courseTeacherSelect = document.getElementById('course-teacher');
  const editCourseTeacherSelect = document.getElementById('edit-course-teacher');
  const stdAdvisorSelect = document.getElementById('std-advisor');

  // Collect teachers and admins from usersData, coursesData, studentsData, and currentUser
  const teachers = [];

  // 1. From usersData
  Object.values(usersData).forEach(u => {
    if (u.name && (u.role === 'teacher' || u.role === 'admin' || !u.role)) {
      teachers.push(u.name.trim().replace(/^"|"$/g, ''));
    }
  });

  // 2. From coursesData
  Object.values(coursesData).forEach(c => {
    if (c.teacher && c.teacher.trim()) {
      teachers.push(c.teacher.trim().replace(/^"|"$/g, ''));
    }
  });

  // 3. From studentsData advisors
  Object.values(studentsData).forEach(s => {
    if (s.advisor && s.advisor.trim()) {
      teachers.push(s.advisor.trim().replace(/^"|"$/g, ''));
    }
  });

  // 4. Current user
  if (currentUser && currentUser.name) {
    teachers.push(currentUser.name.trim().replace(/^"|"$/g, ''));
  }

  // Unique teacher names
  const uniqueTeachers = Array.from(new Set(teachers.filter(Boolean))).sort((a, b) => a.localeCompare(b, 'th'));

  let optionsCourse = `<option value="">-- เลือกครูผู้สอน --</option>`;
  let optionsAdvisor = `<option value="">-- เลือกครูที่ปรึกษา --</option>`;

  uniqueTeachers.forEach(tName => {
    optionsCourse += `<option value="${tName}">${tName}</option>`;
    optionsAdvisor += `<option value="${tName}">${tName}</option>`;
  });

  if (courseTeacherSelect) {
    courseTeacherSelect.innerHTML = optionsCourse;
    if (currentUser && currentUser.name && uniqueTeachers.includes(currentUser.name)) {
      courseTeacherSelect.value = currentUser.name;
    }
  }

  if (editCourseTeacherSelect) {
    editCourseTeacherSelect.innerHTML = optionsCourse;
  }

  if (stdAdvisorSelect) {
    stdAdvisorSelect.innerHTML = optionsAdvisor;
  }
}

function renderTargetClassChips(containerId, courseId, selectedClasses = ['all']) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Gather distinct classes from studentsData
  const classLevels = new Set();
  Object.values(studentsData).forEach(s => {
    if (s.classLevel && s.classLevel.trim()) {
      classLevels.add(s.classLevel.trim());
    }
  });

  // Also include course level if available
  const course = coursesData[courseId];
  if (course && course.level) {
    classLevels.add(course.level.trim());
  }

  // Sort classes
  const sortedClasses = Array.from(classLevels).sort((a, b) => a.localeCompare(b, 'th'));

  // Normalize selectedClasses
  if (typeof selectedClasses === 'string') {
    selectedClasses = selectedClasses.split(',').map(s => s.trim()).filter(Boolean);
  }
  if (!Array.isArray(selectedClasses) || selectedClasses.length === 0) {
    selectedClasses = ['all'];
  }

  const isAll = selectedClasses.includes('all');

  let html = `
    <label class="target-chip ${isAll ? 'active' : ''}" onclick="toggleTargetClassChip('${containerId}', 'all', this)">
      <input type="checkbox" value="all" ${isAll ? 'checked' : ''} style="display:none;">
      <i class="fa-solid fa-globe"></i> ทุกห้องเรียน (ทั้งหมด)
    </label>
  `;

  sortedClasses.forEach(cls => {
    const isChecked = !isAll && selectedClasses.includes(cls);
    html += `
      <label class="target-chip ${isChecked ? 'active' : ''}" onclick="toggleTargetClassChip('${containerId}', '${cls}', this)">
        <input type="checkbox" value="${cls}" ${isChecked ? 'checked' : ''} style="display:none;">
        <i class="fa-solid fa-graduation-cap"></i> ห้อง ${cls}
      </label>
    `;
  });

  container.innerHTML = html;
  updateTargetChipsSummary(containerId);
}

function toggleTargetClassChip(containerId, value, labelEl) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const chips = container.querySelectorAll('.target-chip');
  const allChip = container.querySelector('.target-chip input[value="all"]')?.parentElement;

  if (value === 'all') {
    // If clicking "all", select "all" and uncheck all specific rooms
    chips.forEach(chip => {
      const input = chip.querySelector('input');
      if (input.value === 'all') {
        input.checked = true;
        chip.classList.add('active');
      } else {
        input.checked = false;
        chip.classList.remove('active');
      }
    });
  } else {
    // Specific room chip toggled
    const input = labelEl.querySelector('input');
    const newState = !input.checked;
    input.checked = newState;
    if (newState) {
      labelEl.classList.add('active');
      // Uncheck "all"
      if (allChip) {
        allChip.querySelector('input').checked = false;
        allChip.classList.remove('active');
      }
    } else {
      labelEl.classList.remove('active');
    }

    // If no room is checked, revert back to "all"
    const anyChecked = Array.from(chips).some(chip => {
      const inp = chip.querySelector('input');
      return inp.value !== 'all' && inp.checked;
    });

    if (!anyChecked && allChip) {
      allChip.querySelector('input').checked = true;
      allChip.classList.add('active');
    }
  }

  updateTargetChipsSummary(containerId);
}

function updateTargetChipsSummary(containerId) {
  const selected = getSelectedTargetClasses(containerId);
  let summaryId = 'hw-target-summary';
  if (containerId === 'hw-target-chips-container') summaryId = 'hw-target-summary';
  else if (containerId === 'edit-hw-target-chips-container') summaryId = 'edit-hw-target-summary';
  else if (containerId === 'quiz-target-chips-container') summaryId = 'quiz-target-summary';
  else if (containerId === 'edit-quiz-target-chips-container') summaryId = 'edit-quiz-target-summary';

  const summaryEl = document.getElementById(summaryId);
  if (!summaryEl) return;

  if (selected.includes('all')) {
    summaryEl.innerText = 'ทุกห้องเรียน';
  } else {
    summaryEl.innerText = `เลือกแล้ว (${selected.length} ห้อง): ${selected.join(', ')}`;
  }
}

function onQuizCourseChange(courseId) {
  renderTargetClassChips('quiz-target-chips-container', courseId, ['all']);
}

function onEditQuizCourseChange(courseId) {
  renderTargetClassChips('edit-quiz-target-chips-container', courseId, ['all']);
}

function getSelectedTargetClasses(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return ['all'];

  const checkedInputs = Array.from(container.querySelectorAll('input:checked'));
  const values = checkedInputs.map(inp => inp.value);

  if (values.includes('all') || values.length === 0) {
    return ['all'];
  }
  return values;
}

function updateCourseDropdowns() {
  const hwCourseSelect = document.getElementById('hw-course-id');
  const quizCourseSelect = document.getElementById('quiz-course-id');
  const repCourseFilter = document.getElementById('report-course-filter');

  let options = `<option value="">-- เลือกรายวิชา --</option>`;
  Object.keys(coursesData).forEach(id => {
    const c = coursesData[id];
    options += `<option value="${id}">${c.code} ${c.name} (${c.level})</option>`;
  });

  if (hwCourseSelect) hwCourseSelect.innerHTML = options;
if (quizCourseSelect) quizCourseSelect.innerHTML = options;
  if (repCourseFilter) repCourseFilter.innerHTML = `<option value="">-- ทุกรายวิชา --</option>` + options.replace('<option value="">-- เลือกรายวิชา --</option>', '');
}

function formatThaiDate(dateStr) {
  if (!dateStr) return '-';
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]);
      const day = parseInt(parts[2]);
      const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
      const thaiYear = year > 2500 ? year : year + 543;
      return `${day} ${months[month - 1]} ${thaiYear}`;
    }
    return dateStr;
  } catch (e) {
    return dateStr;
  }
}

function populateGradeLevelDropdowns(selectId, selectedValue = '') {
  const selectEl = document.getElementById(selectId);
  if (!selectEl) return;

  // 1. Extract base grade levels from studentsData (e.g. 'ม.1/1' -> 'ม.1', 'ปวช.2/2' -> 'ปวช.2')
  const systemLevels = new Set();
  Object.values(studentsData).forEach(s => {
    if (s.classLevel && s.classLevel.trim()) {
      const fullClass = s.classLevel.trim();
      const baseLevel = fullClass.includes('/') ? fullClass.split('/')[0].trim() : fullClass;
      if (baseLevel) systemLevels.add(baseLevel);
    }
  });

  // 2. Extract existing levels from coursesData
  Object.values(coursesData).forEach(c => {
    if (c.level && c.level.trim()) {
      const courseLvl = c.level.includes('/') ? c.level.split('/')[0].trim() : c.level.trim();
      if (courseLvl) systemLevels.add(courseLvl);
    }
  });

  // If selectedValue is present, ensure it's included
  if (selectedValue && selectedValue.trim()) {
    systemLevels.add(selectedValue.trim());
  }

  // Fallback if system has no students or courses yet
  if (systemLevels.size === 0) {
    ['ม.1', 'ม.2', 'ม.3', 'ม.4', 'ม.5', 'ม.6', 'ปวช.1', 'ปวช.2', 'ปวช.3'].forEach(l => systemLevels.add(l));
  }

  // Sort natural Thai order
  const sortedLevels = Array.from(systemLevels).sort((a, b) => a.localeCompare(b, 'th'));

  let html = `<option value="">-- เลือกระดับชั้น --</option>`;
  sortedLevels.forEach(lvl => {
    html += `<option value="${lvl}">ระดับชั้น ${lvl}</option>`;
  });
  html += `<option value="__custom__">+ กำหนดระดับชั้นอื่น (เพิ่มใหม่)...</option>`;

  selectEl.innerHTML = html;

  if (selectedValue) {
    selectEl.value = selectedValue;
  }

  selectEl.onchange = function() {
    if (this.value === '__custom__') {
      promptCustomGradeLevel(selectId);
    }
  };
}

function promptCustomGradeLevel(selectId) {
  const selectEl = document.getElementById(selectId);
  if (!selectEl) return;

  if (typeof Swal !== 'undefined') {
    Swal.fire({
      title: 'กำหนดระดับชั้นใหม่',
      text: 'กรอกชื่อระดับชั้นที่ต้องการ (เช่น ม.1, ม.2, ปวช.1, ปวช.2):',
      input: 'text',
      inputPlaceholder: 'เช่น ปวช.3 พิเศษ',
      showCancelButton: true,
      confirmButtonText: 'บันทึกระดับชั้น',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#2563eb',
      customClass: { popup: 'swal2-popup' },
      inputValidator: (value) => {
        if (!value || !value.trim()) {
          return 'กรุณากรอกชื่อระดับชั้น!';
        }
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        const customVal = result.value.trim();
        let opt = selectEl.querySelector(`option[value="${customVal}"]`);
        if (!opt) {
          opt = document.createElement('option');
          opt.value = customVal;
          opt.text = customVal;
          selectEl.insertBefore(opt, selectEl.lastElementChild);
        }
        selectEl.value = customVal;
      } else {
        selectEl.value = '';
      }
    });
  } else {
    const customVal = prompt('กรุณากรอกชื่อระดับชั้น (เช่น ม.1, ปวช.2):');
    if (customVal && customVal.trim()) {
      const val = customVal.trim();
      let opt = selectEl.querySelector(`option[value="${val}"]`);
      if (!opt) {
        opt = document.createElement('option');
        opt.value = val;
        opt.text = val;
        selectEl.appendChild(opt);
      }
      selectEl.value = val;
    } else {
      selectEl.value = '';
    }
  }
}

function openAddCourseModal() {
  document.getElementById('course-code').value = '';
  document.getElementById('course-name').value = '';
  populateGradeLevelDropdowns('course-level');
  populateTeacherDropdowns();
  openModal('modal-add-course');
}

function saveCourseForm(e) {
  e.preventDefault();
  const code = document.getElementById('course-code').value.trim();
  const name = document.getElementById('course-name').value.trim();
  const level = document.getElementById('course-level').value.trim();
  const teacher = document.getElementById('course-teacher').value.trim();

  pushData('courses', {
    code,
    name,
    level,
    teacher,
    createdAt: new Date().toISOString()
  }).then(() => {
    closeModal('modal-add-course');
    showPopupSuccess("สร้างรายวิชาสำเร็จ!", `สร้างรายวิชา ${code} ${name} เรียบร้อยแล้ว`);
    logActivity(`สร้างรายวิชาใหม่: ${code} ${name}`);
  });
}

function getYouTubeEmbedUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const str = url.trim();
  if (!str) return null;

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = str.match(regExp);

  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  
  if (str.includes('youtube.com/embed/')) {
    return str;
  }
  return null;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

function openCreateHomeworkModal(preselectedCourseId = '') {
  document.getElementById('hw-title').value = '';
  document.getElementById('hw-desc').value = '';
  document.getElementById('hw-max-score').value = 10;
  document.getElementById('hw-due-date').value = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
  document.getElementById('hw-youtube-url').value = '';
  document.getElementById('hw-img-file').value = '';

  const courseSelect = document.getElementById('hw-course-id');
  if (courseSelect && preselectedCourseId) {
    courseSelect.value = preselectedCourseId;
  }

  const courseId = courseSelect ? courseSelect.value : '';
  renderTargetClassChips('hw-target-chips-container', courseId, ['all']);

  openModal('modal-create-homework');
}

async function saveHomeworkForm(e) {
  e.preventDefault();
  const courseId = document.getElementById('hw-course-id').value;
  const targetClasses = getSelectedTargetClasses('hw-target-chips-container');
  const targetClass = targetClasses.join(', ');
  const title = document.getElementById('hw-title').value.trim();
  const desc = document.getElementById('hw-desc').value.trim();
  const maxScore = parseInt(document.getElementById('hw-max-score').value) || 10;
  const dueDate = document.getElementById('hw-due-date').value;
  const youtubeUrl = document.getElementById('hw-youtube-url').value.trim();
  const imgFile = document.getElementById('hw-img-file').files[0];

  const btnSave = document.getElementById('btn-save-hw');
  btnSave.disabled = true;
  btnSave.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> กำลังบันทึกการบ้าน...`;

  let pdfs = null;
  let imageUrl = null;

  if (imgFile) {
    const uploadedUrl = await uploadImageFile(imgFile);
    imageUrl = uploadedUrl;
    pdfs = [{ name: imgFile.name, url: uploadedUrl, size: imgFile.size }];
  }

  const newHw = {
    courseId,
    targetClasses,
    targetClass,
    title,
    desc,
    maxScore,
    dueDate,
    youtubeUrl: youtubeUrl || null,
    imageUrl,
    pdfs,
    createdAt: new Date().toISOString(),
    createdBy: currentUser.name
  };

  pushData('homework', newHw).then((newKey) => {
    btnSave.disabled = false;
    btnSave.innerHTML = `<i class="fa-solid fa-paper-plane"></i> ประกาศการบ้าน`;
    closeModal('modal-create-homework');

    // Backup to local client cache (localStorage)
    if (newKey) {
      homeworkData[newKey] = newHw;
      try {
        localStorage.setItem('ag_homework', JSON.stringify(homeworkData));
      } catch (e) {}
    }

    showPopupSuccess("ประกาศการบ้านสำเร็จ!", `มอบหมายการบ้าน ${title} และบันทึกไฟล์เอกสารเรียบร้อยแล้ว`);
    logActivity(`สั่งการบ้านใหม่: ${title}`);
  });
}

function resetCourseFilters() {
  const searchInput = document.getElementById('course-search-input');
  const levelFilter = document.getElementById('course-level-filter');
  if (searchInput) searchInput.value = '';
  if (levelFilter) levelFilter.value = 'all';
  renderCoursesList();
}

function renderCoursesList() {
  const container = document.getElementById('courses-list-container');
  if (!container) return;

  const searchInput = document.getElementById('course-search-input');
  const levelFilter = document.getElementById('course-level-filter');
  const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const selectedLevel = levelFilter ? levelFilter.value : 'all';

  let courseKeys = Object.keys(coursesData);
  const isStudent = currentUser && currentUser.role === 'student';
  const studentClass = (currentUser && currentUser.classLevel) ? currentUser.classLevel.trim() : '';

  // Populate level filter dropdown dynamically
  if (levelFilter && levelFilter.options.length <= 1) {
    const levelSet = new Set();
    Object.values(coursesData).forEach(c => {
      if (c.level && c.level.trim()) levelSet.add(c.level.trim());
    });
    const sortedLevels = Array.from(levelSet).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));
    let levelOpts = `<option value="all">-- ทุกระดับชั้น --</option>`;
    sortedLevels.forEach(lvl => {
      levelOpts += `<option value="${lvl}">ระดับชั้น ${lvl}</option>`;
    });
    levelFilter.innerHTML = levelOpts;
  }

  // Student eligibility filter
  if (isStudent) {
    courseKeys = courseKeys.filter(courseId => {
      return isStudentEligibleForCourse(studentClass, coursesData[courseId]);
    });
  }

  // Level filter
  if (selectedLevel !== 'all') {
    courseKeys = courseKeys.filter(courseId => {
      const c = coursesData[courseId];
      return (c.level || '').trim() === selectedLevel;
    });
  }

  // Search filter
  if (searchQuery) {
    courseKeys = courseKeys.filter(courseId => {
      const c = coursesData[courseId];
      const matchCourse = (c.name || '').toLowerCase().includes(searchQuery) ||
                          (c.code || '').toLowerCase().includes(searchQuery) ||
                          (c.teacher || '').toLowerCase().includes(searchQuery);
      if (matchCourse) return true;

      // Also search through its homeworks
      const hasMatchingHw = Object.values(homeworkData).some(hw => {
        return hw.courseId === courseId && (
          (hw.title || '').toLowerCase().includes(searchQuery) ||
          (hw.desc || '').toLowerCase().includes(searchQuery)
        );
      });
      return hasMatchingHw;
    });
  }

  if (courseKeys.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:48px 20px; background:#f8fafc; border:2px dashed #cbd5e1; border-radius:18px; margin:10px 0;">
        <div style="width:64px; height:64px; border-radius:50%; background:#eff6ff; color:var(--primary); display:flex; align-items:center; justify-content:center; font-size:1.8rem; margin:0 auto 16px;">
          <i class="fa-solid fa-folder-open"></i>
        </div>
        <h4 style="font-size:1.2rem; font-weight:800; color:#0f172a; margin-bottom:6px;">${searchQuery ? 'ไม่พบรายวิชาหรือการบ้านที่ค้นหา' : (isStudent ? 'ยังไม่มีรายวิชาสำหรับห้องเรียนของคุณ' : 'ยังไม่มีรายวิชาในระบบ')}</h4>
        <p style="color:#64748b; font-size:0.9rem; margin-bottom:18px;">${searchQuery ? `ไม่พบข้อมูลที่ตรงกับคำค้นหา "${searchQuery}"` : (isStudent ? 'เมื่อคุณครูเพิ่มรายวิชาสำหรับระดับชั้นของคุณ รายวิชาจะปรากฏที่นี่โดยอัตโนมัติ' : 'คุณครูสามารถสร้างรายวิชาและมอบหมายการบ้านเพื่อเริ่มต้นการเรียนการสอนได้ทันที')}</p>
        ${(currentUser && currentUser.role !== 'student' && !searchQuery) ? `
          <button class="btn btn-primary" onclick="openAddCourseModal()" style="border-radius:10px; font-weight:700;">
            <i class="fa-solid fa-plus-circle"></i> สร้างรายวิชาแรก
          </button>
        ` : ''}
      </div>
    `;
    return;
  }

  const courseThemes = [
    { cls: 'course-theme-blue', border: '#2563eb', icon: 'fa-solid fa-code' },
    { cls: 'course-theme-indigo', border: '#4f46e5', icon: 'fa-solid fa-microchip' },
    { cls: 'course-theme-emerald', border: '#059669', icon: 'fa-solid fa-laptop-code' },
    { cls: 'course-theme-purple', border: '#7e22ce', icon: 'fa-solid fa-robot' },
    { cls: 'course-theme-amber', border: '#ea580c', icon: 'fa-solid fa-book-open' }
  ];

  let html = '';
  courseKeys.forEach((courseId, index) => {
    const course = coursesData[courseId];
    const theme = courseThemes[index % courseThemes.length];
    const cleanTeacher = (course.teacher || 'ยังไม่ระบุ').trim().replace(/^"|"$/g, '');
    const cleanCode = (course.code || '-').trim();
    
    // Find homeworks for this course
    const courseHws = Object.keys(homeworkData)
      .filter(hwId => {
        const hw = homeworkData[hwId];
        if (hw.courseId !== courseId) return false;

        // Target classroom visibility filter for students
        if (isStudent) {
          return isStudentEligibleForHomework(studentClass, hw);
        }
        return true;
      })
      .map(hwId => ({ id: hwId, ...homeworkData[hwId] }));

    html += `
      <div class="course-card-modern">
        <!-- Vibrant Hero Banner -->
        <div class="course-hero-banner ${theme.cls}">
          <div style="flex:1; min-width:260px;">
            <div class="course-meta-pills">
              <span class="course-pill-code">
                <i class="${theme.icon}"></i> ${cleanCode}
              </span>
              <span class="course-pill-level">
                <i class="fa-solid fa-graduation-cap"></i> ระดับชั้น ${course.level || '-'}
              </span>
              <span class="course-pill-count">
                <i class="fa-solid fa-clipboard-list" style="color:${theme.border};"></i> ${courseHws.length} ชิ้นงาน
              </span>
            </div>
            <h3 class="course-title-text">${course.name}</h3>
            <div class="course-teacher-info">
              <i class="fa-solid fa-chalkboard-user"></i> ครูผู้สอน: <span>${cleanTeacher}</span>
            </div>
          </div>

          ${(currentUser && currentUser.role !== 'student') ? `
            <div class="course-hero-actions">
              <button class="course-glass-btn btn-glass-success" onclick="openCreateHomeworkModal('${courseId}')" title="สั่งการบ้านในวิชานี้">
                <i class="fa-solid fa-plus-circle"></i> สั่งการบ้าน
              </button>
              <button class="course-glass-btn" onclick="openEditCourseModal('${courseId}')" title="แก้ไขข้อมูลวิชา">
                <i class="fa-solid fa-pen-to-square"></i> แก้ไขวิชา
              </button>
              <button class="course-glass-btn btn-glass-danger" onclick="deleteCourse('${courseId}')" title="ลบรายวิชานี้">
                <i class="fa-solid fa-trash-can"></i> ลบวิชา
              </button>
            </div>
          ` : ''}
        </div>

        <!-- Course Content & Homework Grid -->
        <div class="course-card-content">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid #f1f5f9;">
            <div style="font-size:1.05rem; font-weight:800; color:#1e293b; display:flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-layer-group" style="color:${theme.border};"></i> รายการการบ้านและภาระงาน (${courseHws.length} ชิ้น)
            </div>
          </div>
    `;

    if (courseHws.length === 0) {
      html += `
        <div style="padding:28px 20px; background:#f8fafc; border:1.5px dashed #cbd5e1; border-radius:14px; text-align:center; color:#64748b; font-size:0.92rem; margin:10px 0;">
          <i class="fa-solid fa-inbox" style="font-size:1.6rem; color:#94a3b8; display:block; margin-bottom:6px;"></i>
          ยังไม่มีการบ้านในวิชานี้ (หรือไม่มีงานที่มอบหมายให้ห้องของคุณ)
        </div>
      `;
    } else {
      html += `<div class="homework-grid">`;
      courseHws.forEach(hw => {
        const studentSub = (submissionsData[hw.id] && currentUser.studentId) 
          ? submissionsData[hw.id][currentUser.studentId] 
          : null;
        
        const subCount = submissionsData[hw.id] ? Object.keys(submissionsData[hw.id]).length : 0;
        
        // Extract PDF / Attachment file info
        let fileUrl = null;
        let fileName = hw.title || 'เอกสารคำสั่งงาน';
        if (hw.pdfs && Array.isArray(hw.pdfs) && hw.pdfs.length > 0 && hw.pdfs[0].url) {
          fileUrl = hw.pdfs[0].url;
          if (hw.pdfs[0].name) fileName = hw.pdfs[0].name;
        } else if (hw.imageUrl) {
          fileUrl = hw.imageUrl;
        }

        const isPdf = fileUrl && (fileUrl.includes('application/pdf') || fileUrl.includes('.pdf') || fileUrl.toLowerCase().includes('pdf'));
        const targets = hw.targetClasses || (hw.targetClass ? hw.targetClass.split(',').map(s => s.trim()) : ['all']);
        const isTargetAll = targets.includes('all') || targets.length === 0;
        const targetLabel = isTargetAll ? 'ทุกห้องเรียน' : 'ห้อง ' + targets.join(', ');
        const embedUrl = getYouTubeEmbedUrl(hw.youtubeUrl);

        html += `
          <div class="homework-card-modern" style="border-top-color:${theme.border};">
            <div>
              <!-- Top Badges -->
              <div class="hw-card-top">
                <span class="badge ${isTargetAll ? 'badge-purple' : 'badge-yellow'}" style="font-size:0.8rem; font-weight:700; padding:4px 10px; border-radius:8px;">
                  <i class="${isTargetAll ? 'fa-solid fa-globe' : 'fa-solid fa-chalkboard'}"></i> ${targetLabel}
                </span>
                <span class="badge" style="background:#fef3c7; color:#b45309; border:1px solid #fde68a; font-weight:800; font-size:0.8rem; padding:4px 10px; border-radius:8px;">
                  <i class="fa-solid fa-star"></i> เต็ม ${hw.maxScore} คะแนน
                </span>
              </div>

              <!-- Title & Description -->
              <h4 class="hw-title-text">${hw.title}</h4>
              <div class="hw-desc-text">${hw.desc || 'ไม่มีคำอธิบายเพิ่มเติม'}</div>

              <!-- YouTube Embed -->
              ${embedUrl ? `
                <div style="margin:10px 0; border-radius:12px; overflow:hidden; border:1px solid #e2e8f0; box-shadow:0 2px 8px rgba(0,0,0,0.1); background:#000;">
                  <div style="position:relative; padding-bottom:56.25%; height:0;">
                    <iframe src="${embedUrl}" title="${hw.title || 'YouTube video'}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                  </div>
                </div>
              ` : ''}
              
              <!-- PDF / Image Attachment Button -->
              ${fileUrl ? `
                <div style="margin:8px 0;">
                  <button type="button" class="hw-attachment-btn" onclick="showPDFPreviewModal('${fileUrl.replace(/'/g, "\\'")}', '${fileName.replace(/'/g, "\\'")}')">
                    <i class="${isPdf ? 'fa-solid fa-file-pdf' : 'fa-solid fa-image'}" style="font-size:1.2rem; color:${isPdf ? '#ef4444' : '#2563eb'};"></i> 
                    <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1;">📄 ${fileName}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.75rem; opacity:0.6;"></i>
                  </button>
                </div>
              ` : ''}

              <!-- Due Date -->
              <div class="hw-due-date-badge">
                <i class="fa-regular fa-calendar-check" style="color:${theme.border}; font-size:0.92rem;"></i> กำหนดส่ง: <span style="color:#1e293b; font-weight:700;">${formatThaiDate(hw.dueDate)}</span>
              </div>
            </div>

            <!-- Footer Controls -->
            <div class="hw-card-bottom">
              ${(currentUser && currentUser.role === 'student') ? `
                ${studentSub ? `
                  <div style="display:flex; flex-direction:column; gap:8px; width:100%;">
                    <div style="display:flex; justify-content:space-between; align-items:center; background:#ecfdf5; border:1.5px solid #a7f3d0; border-radius:10px; padding:8px 12px; width:100%;">
                      <span style="color:#059669; font-weight:700; font-size:0.86rem;">
                        <i class="fa-solid fa-circle-check"></i> ส่งงานเรียบร้อยแล้ว
                        ${getHomeworkSubmissionAttachments(studentSub).length > 0 ? `<span style="font-size:0.78rem; color:#047857;">(${getHomeworkSubmissionAttachments(studentSub).length} ไฟล์)</span>` : ''}
                      </span>
                      <span class="badge ${studentSub.score !== undefined ? 'badge-green' : 'badge-yellow'}" style="font-weight:800; font-size:0.84rem; padding:4px 10px;">
                        ${studentSub.score !== undefined ? studentSub.score + ' / ' + hw.maxScore + ' คะแนน' : 'รอตรวจ'}
                      </span>
                    </div>
                    ${getHomeworkSubmissionAttachments(studentSub).length > 0 ? `
                      <div style="display:flex; flex-wrap:wrap; gap:6px;">
                        ${getHomeworkSubmissionAttachments(studentSub).map((att, aIdx, arr) => {
                          const isPdf = att.type === 'pdf' || isPdfUrlOrFile(att.url);
                          const safeUrl = att.url.replace(/'/g, "\\'");
                          const label = arr.length > 1 ? (isPdf ? `PDF #${aIdx + 1}` : `รูปที่ ${aIdx + 1}`) : (isPdf ? 'ดูไฟล์ PDF ที่ส่ง' : 'ดูรูปงานที่ส่ง');
                          return `
                            <button type="button" class="btn btn-sm btn-outline-primary" style="border-radius:8px; font-size:0.76rem; font-weight:700; padding:3px 9px;" onclick="showPDFPreviewModal('${safeUrl}', '${label}')">
                              <i class="${isPdf ? 'fa-solid fa-file-pdf' : 'fa-solid fa-image'}"></i> ${label}
                            </button>
                          `;
                        }).join('')}
                      </div>
                    ` : ''}
                    ${studentSub.comment ? `
                      <div style="font-size:0.82rem; color:#1e40af; background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:6px 10px;">
                        <i class="fa-solid fa-comment-dots"></i> <strong>ข้อเสนอแนะครู:</strong> ${studentSub.comment}
                      </div>
                    ` : ''}
                  </div>
                ` : `
                  <div style="display:flex; flex-direction:column; gap:7px; width:100%;">
                    <button class="btn btn-primary" onclick="openSubmitHomeworkWithDrawing('${hw.id}')" style="width:100%; border-radius:10px; font-weight:800; padding:9px 14px; background:linear-gradient(135deg, #4f46e5, #7c3aed, #db2777); border:none; box-shadow:0 4px 12px rgba(124,58,237,0.3);">
                      <i class="fa-solid fa-palette"></i> เขียน / วาดระบายสีส่งงาน (iPad)
                    </button>
                    <button class="btn btn-primary" onclick="openSubmitHomeworkModal('${hw.id}')" style="width:100%; border-radius:10px; font-weight:800; padding:8px 14px; background:linear-gradient(135deg, #2563eb, #1d4ed8); box-shadow:0 3px 10px rgba(37,99,235,0.25);">
                      <i class="fa-solid fa-cloud-arrow-up"></i> ส่งการบ้าน / แนบรูปและไฟล์
                    </button>
                  </div>
                `}
              ` : `
                <span class="badge badge-purple" style="font-size:0.82rem; font-weight:700; padding:6px 12px; border-radius:8px;">
                  <i class="fa-solid fa-user-check"></i> ส่งแล้ว ${subCount} คน
                </span>
                <div style="display:flex; gap:6px;">
                  <button class="btn btn-sm btn-primary" onclick="openGradeSubmissionsModal('${hw.id}')" title="ตรวจงานนักเรียน" style="border-radius:8px; font-weight:700; padding:6px 12px; box-shadow:0 2px 6px rgba(37,99,235,0.25);">
                    <i class="fa-solid fa-clipboard-check"></i> ตรวจงาน
                  </button>
                  <button class="btn btn-sm btn-outline-primary" onclick="openEditHomeworkModal('${hw.id}')" title="แก้ไขการบ้าน" style="border-radius:8px; padding:6px 9px;">
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button class="btn btn-sm btn-outline-danger" onclick="deleteHomework('${hw.id}')" title="ลบการบ้าน" style="border-radius:8px; padding:6px 9px;">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              `}
            </div>
          </div>
        `;
      });
      html += `</div>`;
    }

    html += `
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function deleteCourse(courseId) {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์ลบรายวิชา");
    return;
  }
  showPopupConfirm("ยืนยันลบรายวิชา", "คุณต้องการลบรายวิชานี้และข้อมูลการบ้านทั้งหมดใช่หรือไม่?", "ลบรายวิชา", "warning").then((confirmed) => {
    if (confirmed) {
      deleteData(`courses/${courseId}`);
      showPopupSuccess("ลบรายวิชาสำเร็จ", "ลบข้อมูลรายวิชาเรียบร้อยแล้ว");
      logActivity(`ลบรายวิชา`);
    }
  });
}

function openEditCourseModal(courseId) {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์แก้ไขรายวิชา");
    return;
  }
  const course = coursesData[courseId];
  if (!course) return;

  document.getElementById('edit-course-id').value = courseId;
  document.getElementById('edit-course-code').value = course.code || '';
  document.getElementById('edit-course-name').value = course.name || '';
  
  populateGradeLevelDropdowns('edit-course-level', course.level || '');
  populateTeacherDropdowns();

  const teacherSelect = document.getElementById('edit-course-teacher');
  if (teacherSelect) {
    const courseTeacher = (course.teacher || '').trim().replace(/^"|"$/g, '');
    if (courseTeacher) {
      let exists = Array.from(teacherSelect.options).some(opt => opt.value === courseTeacher);
      if (!exists) {
        const newOpt = document.createElement('option');
        newOpt.value = courseTeacher;
        newOpt.textContent = courseTeacher;
        teacherSelect.appendChild(newOpt);
      }
      teacherSelect.value = courseTeacher;
    }
  }

  openModal('modal-edit-course');
}

function saveEditCourseForm(e) {
  e.preventDefault();
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์แก้ไขรายวิชา");
    return;
  }
  const courseId = document.getElementById('edit-course-id').value;
  const code = document.getElementById('edit-course-code').value.trim();
  const name = document.getElementById('edit-course-name').value.trim();
  const level = document.getElementById('edit-course-level').value.trim();
  const teacher = document.getElementById('edit-course-teacher').value.trim();

  updateData(`courses/${courseId}`, {
    code,
    name,
    level,
    teacher,
    updatedAt: new Date().toISOString()
  }).then(() => {
    closeModal('modal-edit-course');
    showPopupSuccess("แก้ไขรายวิชาสำเร็จ!", `อัปเดตข้อมูลวิชา ${code} ${name} เรียบร้อยแล้ว`);
    logActivity(`แก้ไขรายวิชา: ${code} ${name}`);
  });
}

function openEditHomeworkModal(hwId) {
  const hw = homeworkData[hwId];
  if (!hw) return;

  document.getElementById('edit-hw-id').value = hwId;
  document.getElementById('edit-hw-title').value = hw.title || '';
  document.getElementById('edit-hw-desc').value = hw.desc || '';
  document.getElementById('edit-hw-max-score').value = hw.maxScore || 10;
  document.getElementById('edit-hw-due-date').value = hw.dueDate || '';
  document.getElementById('edit-hw-youtube-url').value = hw.youtubeUrl || '';
  document.getElementById('edit-hw-file').value = '';

  const selectedTargets = hw.targetClasses || (hw.targetClass ? hw.targetClass.split(',').map(s => s.trim()) : ['all']);
  renderTargetClassChips('edit-hw-target-chips-container', hw.courseId, selectedTargets);

  const currentFileDiv = document.getElementById('edit-hw-file-current');
  let currentFileUrl = null;
  let currentFileName = hw.title || 'ไฟล์แนบปัจจุบัน';
  if (hw.pdfs && Array.isArray(hw.pdfs) && hw.pdfs.length > 0 && hw.pdfs[0].url) {
    currentFileUrl = hw.pdfs[0].url;
    if (hw.pdfs[0].name) currentFileName = hw.pdfs[0].name;
  } else if (hw.imageUrl) {
    currentFileUrl = hw.imageUrl;
  }

  if (currentFileUrl) {
    const isPdf = currentFileUrl.includes('application/pdf') || currentFileUrl.includes('.pdf') || currentFileUrl.toLowerCase().includes('pdf');
    currentFileDiv.innerHTML = `
      <div style="font-size:0.88rem; color:var(--text-muted); margin-bottom:4px;">ไฟล์แนบปัจจุบัน:</div>
      <button type="button" class="btn btn-sm ${isPdf ? 'btn-outline-danger' : 'btn-outline-primary'}" onclick="showPDFPreviewModal('${currentFileUrl.replace(/'/g, "\\'")}', '${currentFileName.replace(/'/g, "\\'")}')">
        <i class="${isPdf ? 'fa-solid fa-file-pdf' : 'fa-solid fa-image'}" style="color:${isPdf ? '#ef4444' : '#2563eb'};"></i> ดูตัวอย่างไฟล์แนบปัจจุบัน (${currentFileName})
      </button>
    `;
  } else {
    currentFileDiv.innerHTML = '<span style="font-size:0.85rem; color:var(--text-muted);">ยังไม่มีไฟล์แนบ</span>';
  }

  openModal('modal-edit-homework');
}

async function saveEditHomeworkForm(e) {
  e.preventDefault();
  const hwId = document.getElementById('edit-hw-id').value;
  const targetClasses = getSelectedTargetClasses('edit-hw-target-chips-container');
  const targetClass = targetClasses.join(', ');
  const title = document.getElementById('edit-hw-title').value.trim();
  const desc = document.getElementById('edit-hw-desc').value.trim();
  const maxScore = parseInt(document.getElementById('edit-hw-max-score').value) || 10;
  const dueDate = document.getElementById('edit-hw-due-date').value;
  const youtubeUrl = document.getElementById('edit-hw-youtube-url').value.trim();
  const fileInput = document.getElementById('edit-hw-file').files[0];

  const btnUpdate = document.getElementById('btn-update-hw');
  btnUpdate.disabled = true;
  btnUpdate.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> กำลังบันทึก...`;

  const existingHw = homeworkData[hwId] || {};
  let imageUrl = existingHw.imageUrl || null;
  let pdfs = existingHw.pdfs || null;

  if (fileInput) {
    const uploadedUrl = await uploadImageFile(fileInput);
    imageUrl = uploadedUrl;
    pdfs = [{ name: fileInput.name, url: uploadedUrl, size: fileInput.size }];
  }

  const updatedHw = {
    targetClasses,
    targetClass,
    title,
    desc,
    maxScore,
    dueDate,
    youtubeUrl: youtubeUrl || null,
    imageUrl,
    pdfs,
    updatedAt: new Date().toISOString()
  };

  updateData(`homework/${hwId}`, updatedHw).then(() => {
    btnUpdate.disabled = false;
    btnUpdate.innerHTML = `<i class="fa-solid fa-save"></i> บันทึกการแก้ไข`;
    closeModal('modal-edit-homework');

    // Backup to local client cache (localStorage)
    homeworkData[hwId] = { ...existingHw, ...updatedHw };
    try {
      localStorage.setItem('ag_homework', JSON.stringify(homeworkData));
    } catch (e) {}

    showPopupSuccess("แก้ไขการบ้านสำเร็จ!", `อัปเดตข้อมูลการบ้าน ${title} เรียบร้อยแล้ว`);
    logActivity(`แก้ไขการบ้าน: ${title}`);
  });
}

function deleteHomework(hwId) {
  const hw = homeworkData[hwId];
  const title = hw ? hw.title : 'การบ้าน';

  showPopupConfirm("ยืนยันลบการบ้าน", `คุณต้องการลบการบ้าน "${title}" ใช่หรือไม่?`, "ลบการบ้าน", "warning").then((confirmed) => {
    if (confirmed) {
      deleteData(`homework/${hwId}`);
      deleteData(`homework_submissions/${hwId}`);
      showPopupSuccess("ลบการบ้านสำเร็จ", `ลบการบ้าน "${title}" ออกจากระบบเรียบร้อยแล้ว`);
      logActivity(`ลบการบ้าน: ${title}`);
    }
  });
}

// Student Submit Homework - Multi-Image & PDF Live Preview & Upload Handling
let currentSelectedStudentFile = null;
let currentSelectedStudentFiles = [];

function getHomeworkSubmissionAttachments(sub) {
  if (!sub) return [];
  const list = [];
  if (Array.isArray(sub.attachments) && sub.attachments.length > 0) {
    sub.attachments.forEach((att, idx) => {
      if (typeof att === 'string' && att.trim()) {
        const isPdf = isPdfUrlOrFile(att);
        list.push({
          url: att.trim(),
          name: isPdf ? `เอกสาร PDF #${idx + 1}` : `รูปชิ้นงาน #${idx + 1}`,
          type: isPdf ? 'pdf' : 'image'
        });
      } else if (att && typeof att === 'object' && att.url) {
        const isPdf = att.type === 'pdf' || isPdfUrlOrFile(att.url) || (att.name && att.name.toLowerCase().endsWith('.pdf'));
        list.push({
          url: att.url,
          name: att.name || (isPdf ? `เอกสาร PDF #${idx + 1}` : `รูปชิ้นงาน #${idx + 1}`),
          type: isPdf ? 'pdf' : 'image'
        });
      }
    });
    return list;
  }

  if (Array.isArray(sub.imageUrls) && sub.imageUrls.length > 0) {
    sub.imageUrls.forEach((u, idx) => {
      if (u && typeof u === 'string' && u.trim()) {
        const isPdf = isPdfUrlOrFile(u);
        list.push({
          url: u.trim(),
          name: isPdf ? `เอกสาร PDF #${idx + 1}` : `รูปชิ้นงาน #${idx + 1}`,
          type: isPdf ? 'pdf' : 'image'
        });
      }
    });
    return list;
  }

  if (sub.imageUrl && typeof sub.imageUrl === 'string' && sub.imageUrl.trim()) {
    const isPdf = isPdfUrlOrFile(sub.imageUrl);
    list.push({
      url: sub.imageUrl.trim(),
      name: isPdf ? 'เอกสาร PDF ชิ้นงาน' : 'รูปชิ้นงาน',
      type: isPdf ? 'pdf' : 'image'
    });
  }

  return list;
}

function handleStudentFileSelection(input) {
  const files = input.files ? Array.from(input.files) : [];
  if (files.length === 0) {
    if (currentSelectedStudentFiles.length === 0) {
      clearStudentFileSelection();
    }
    return;
  }

  let addedCount = 0;
  files.forEach(file => {
    const isImage = file.type && file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || (file.name && file.name.toLowerCase().endsWith('.pdf'));
    if (isImage || isPdf) {
      const fileSizeMb = (file.size / (1024 * 1024)).toFixed(2);
      const fileSizeText = file.size > 1024 * 1024 ? `${fileSizeMb} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
      const previewUrl = URL.createObjectURL(file);

      currentSelectedStudentFiles.push({
        file: file,
        previewUrl: previewUrl,
        isPdf: isPdf,
        name: file.name,
        size: file.size,
        sizeText: fileSizeText
      });
      addedCount++;
    }
  });

  if (addedCount === 0) {
    showPopupWarning("ประเภทไฟล์ไม่รองรับ", "กรุณาเลือกไฟล์รูปภาพ (JPG, PNG, WebP) หรือไฟล์เอกสาร PDF เท่านั้น");
  }

  // Reset input so user can pick additional files or re-select
  input.value = '';
  currentSelectedStudentFile = currentSelectedStudentFiles[0] ? currentSelectedStudentFiles[0].file : null;
  renderStudentSelectedFilesPreview();
}

function removeStudentSelectedFile(index, e) {
  if (e) e.stopPropagation();
  if (index >= 0 && index < currentSelectedStudentFiles.length) {
    const removed = currentSelectedStudentFiles[index];
    if (removed && removed.previewUrl && removed.previewUrl.startsWith('blob:')) {
      try { URL.revokeObjectURL(removed.previewUrl); } catch (err) {}
    }
    if (removed && removed.sheetId && typeof hwDrawState !== 'undefined' && Array.isArray(hwDrawState.sheets)) {
      const sIdx = hwDrawState.sheets.findIndex(s => s.id === removed.sheetId);
      if (sIdx !== -1) {
        hwDrawState.sheets.splice(sIdx, 1);
        if (hwDrawState.currentSheetIndex >= hwDrawState.sheets.length) {
          hwDrawState.currentSheetIndex = Math.max(0, hwDrawState.sheets.length - 1);
        }
      }
    }
    currentSelectedStudentFiles.splice(index, 1);
  }
  currentSelectedStudentFile = currentSelectedStudentFiles[0] ? currentSelectedStudentFiles[0].file : null;
  if (currentSelectedStudentFiles.length === 0) {
    clearStudentFileSelection();
  } else {
    renderStudentSelectedFilesPreview();
  }
}

function renderStudentSelectedFilesPreview() {
  const promptEl = document.getElementById('submit-dropzone-prompt');
  const previewContainer = document.getElementById('submit-preview-container');
  const statusBadge = document.getElementById('submit-file-status-badge');
  const dropzone = document.getElementById('submit-dropzone');
  const addMoreBtn = document.getElementById('btn-add-more-student-files');

  const count = currentSelectedStudentFiles.length;
  if (count === 0) {
    clearStudentFileSelection();
    return;
  }

  const totalBytes = currentSelectedStudentFiles.reduce((sum, item) => sum + (item.size || 0), 0);
  const totalSizeText = totalBytes > 1024 * 1024
    ? `${(totalBytes / (1024 * 1024)).toFixed(2)} MB`
    : `${Math.max(1, Math.round(totalBytes / 1024))} KB`;

  if (dropzone) dropzone.classList.add('has-file');
  if (promptEl) promptEl.style.display = 'none';
  if (addMoreBtn) addMoreBtn.style.display = 'inline-flex';

  if (statusBadge) {
    statusBadge.className = 'badge badge-green';
    statusBadge.innerHTML = `<i class="fa-solid fa-circle-check"></i> เลือกแล้ว ${count} ไฟล์ (${totalSizeText})`;
  }

  if (!previewContainer) return;
  previewContainer.style.display = 'block';

  let cardsHtml = currentSelectedStudentFiles.map((item, idx) => {
    const safeName = (item.name || `ไฟล์ที่ ${idx + 1}`).replace(/'/g, "\\'");
    if (item.isPdf) {
      return `
        <div class="builder-pdf-card" style="width:155px;">
          <div class="builder-pdf-card-top" onclick="showPDFPreviewModal('${item.previewUrl}', '${safeName}')" title="คลิกเพื่อดูตัวอย่าง PDF">
            <div class="builder-pdf-icon-wrap">
              <i class="fa-solid fa-file-pdf"></i>
            </div>
            <div class="builder-pdf-name-text">${item.name}</div>
            <span class="builder-att-badge-pdf">PDF #${idx + 1}</span>
          </div>
          <div class="builder-attachment-card-footer">
            <button type="button" class="btn-builder-att-action btn-zoom" onclick="showPDFPreviewModal('${item.previewUrl}', '${safeName}')" title="ดูตัวอย่าง">
              <i class="fa-solid fa-eye"></i> ดูไฟล์
            </button>
            <button type="button" class="btn-builder-att-action btn-del" onclick="removeStudentSelectedFile(${idx}, event)" title="ลบไฟล์นี้">
              <i class="fa-solid fa-trash-can"></i> ลบ
            </button>
          </div>
        </div>
      `;
    } else {
      const editBtnHtml = item.sheetId
        ? `<button type="button" class="btn-builder-att-action" style="background:#eff6ff; color:#2563eb; font-weight:800;" onclick="editHwCanvasSheetById('${item.sheetId}', event)" title="กลับไปแก้ไขแผ่นกระดาษนี้"><i class="fa-solid fa-pen-to-square"></i> แก้ไข</button>`
        : `<button type="button" class="btn-builder-att-action btn-zoom" onclick="showPDFPreviewModal('${item.previewUrl}', '${safeName} (รูปที่ ${idx + 1}/${count})')" title="ดูภาพขยาย"><i class="fa-solid fa-magnifying-glass-plus"></i> ขยาย</button>`;
      return `
        <div class="builder-image-card" style="width:155px;">
          <div class="builder-image-thumb-wrap" style="height:105px;">
            <img src="${item.previewUrl}" class="builder-image-thumb-grid" alt="รูปที่ ${idx + 1}" onclick="showPDFPreviewModal('${item.previewUrl}', '${safeName} (รูปที่ ${idx + 1}/${count})')" title="คลิกเพื่อดูภาพขยาย">
            <span class="builder-img-number-badge">${item.sheetId ? `แผ่นที่ ${idx + 1}` : `รูปที่ ${idx + 1}`}</span>
          </div>
          <div style="padding:4px 8px; font-size:0.74rem; color:#334155; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; background:#ffffff; border-top:1px solid #f1f5f9;">
            ${item.name} <span style="color:#64748b;">(${item.sizeText})</span>
          </div>
          <div class="builder-attachment-card-footer">
            ${editBtnHtml}
            <button type="button" class="btn-builder-att-action btn-del" onclick="removeStudentSelectedFile(${idx}, event)" title="ลบรูปนี้">
              <i class="fa-solid fa-trash-can"></i> ลบ
            </button>
          </div>
        </div>
      `;
    }
  }).join('');

  previewContainer.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; padding-bottom:8px; border-bottom:1px dashed #e2e8f0;">
      <div style="font-size:0.86rem; font-weight:700; color:#1e293b;">
        <i class="fa-solid fa-images" style="color:var(--primary);"></i> รายการไฟล์ชิ้นงานที่เตรียมส่ง (${count} ไฟล์)
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn btn-sm" onclick="openHomeworkDrawingStudio()" style="border-radius:8px; padding:4px 10px; font-size:0.78rem; font-weight:800; background:linear-gradient(135deg, #4f46e5, #db2777); color:#fff; border:none;">
          <i class="fa-solid fa-palette"></i> วาด/เขียนเพิ่มอีกหน้า
        </button>
        <button type="button" class="btn btn-sm btn-outline-primary" onclick="document.getElementById('submit-img-file').click()" style="border-radius:8px; padding:4px 10px; font-size:0.78rem; font-weight:700;">
          <i class="fa-solid fa-plus"></i> เพิ่มรูปภาพอีก
        </button>
        <button type="button" class="btn btn-sm btn-outline-danger" onclick="clearStudentFileSelection(event)" style="border-radius:8px; padding:4px 10px; font-size:0.78rem; font-weight:700;">
          <i class="fa-solid fa-trash-can"></i> ล้างทั้งหมด
        </button>
      </div>
    </div>
    <div class="builder-attachments-gallery-grid" style="margin-top:4px;">
      ${cardsHtml}
      <div class="builder-image-add-card" style="width:120px; min-height:145px;" onclick="document.getElementById('submit-img-file').click()" title="คลิกเพื่อเพิ่มรูปภาพหรือไฟล์ PDF เพิ่มเติม">
        <i class="fa-solid fa-camera" style="font-size:1.4rem; color:#2563eb;"></i>
        <span style="font-size:0.8rem; font-weight:800; color:#1d4ed8; margin-top:6px; text-align:center; padding:0 6px;">+ เพิ่มรูปภาพ<br>หรือไฟล์อีก</span>
      </div>
    </div>
  `;
}

function clearStudentFileSelection(e) {
  if (e) {
    e.stopPropagation();
    if (typeof hwDrawState !== 'undefined') {
      hwDrawState.sheets = [];
      hwDrawState.currentSheetIndex = 0;
      hwDrawState.shapes = [];
      hwDrawState.selectedShapeId = null;
      hwDrawState.undoStack = [];
      hwDrawState.redoStack = [];
      if (typeof clearHwDrawLayerOnly === 'function') clearHwDrawLayerOnly();
    }
  }
  const fileInput = document.getElementById('submit-img-file');
  if (fileInput) fileInput.value = '';
  
  currentSelectedStudentFiles.forEach(item => {
    if (item && item.previewUrl && item.previewUrl.startsWith('blob:')) {
      try { URL.revokeObjectURL(item.previewUrl); } catch (err) {}
    }
  });
  currentSelectedStudentFiles = [];
  currentSelectedStudentFile = null;

  const promptEl = document.getElementById('submit-dropzone-prompt');
  const previewContainer = document.getElementById('submit-preview-container');
  const statusBadge = document.getElementById('submit-file-status-badge');
  const dropzone = document.getElementById('submit-dropzone');
  const addMoreBtn = document.getElementById('btn-add-more-student-files');

  if (dropzone) dropzone.classList.remove('has-file');
  if (promptEl) promptEl.style.display = 'flex';
  if (addMoreBtn) addMoreBtn.style.display = 'none';
  if (previewContainer) {
    previewContainer.style.display = 'none';
    previewContainer.innerHTML = '';
  }
  if (statusBadge) {
    statusBadge.className = 'badge badge-purple';
    statusBadge.innerText = 'ยังไม่ได้เลือกไฟล์';
  }
}

function openSubmitHomeworkModal(hwId) {
  const hw = homeworkData[hwId];
  if (!hw) return;

  const embedUrl = getYouTubeEmbedUrl(hw.youtubeUrl);
  
  let fileUrl = null;
  let fileName = hw.title || 'เอกสารคำสั่งงาน';
  if (hw.pdfs && Array.isArray(hw.pdfs) && hw.pdfs.length > 0 && hw.pdfs[0].url) {
    fileUrl = hw.pdfs[0].url;
    if (hw.pdfs[0].name) fileName = hw.pdfs[0].name;
  } else if (hw.imageUrl) {
    fileUrl = hw.imageUrl;
  }

  const isPdf = fileUrl && (fileUrl.includes('application/pdf') || fileUrl.includes('.pdf') || fileUrl.toLowerCase().includes('pdf'));

  let mediaHtml = '';
  if (embedUrl) {
    mediaHtml += `
      <div style="margin:12px 0; border-radius:12px; overflow:hidden; border:1px solid var(--border); background:#000; box-shadow:var(--shadow-sm);">
        <div style="position:relative; padding-bottom:56.25%; height:0;">
          <iframe src="${embedUrl}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
        </div>
      </div>
    `;
  }
  if (fileUrl) {
    mediaHtml += `
      <div style="margin:10px 0; display:flex; flex-wrap:wrap; gap:8px;">
        <button type="button" class="btn btn-sm ${isPdf ? 'btn-outline-danger' : 'btn-outline-primary'}" onclick="showPDFPreviewModal('${fileUrl.replace(/'/g, "\\'")}', '${fileName.replace(/'/g, "\\'")}')" style="display:inline-flex; align-items:center; gap:8px; font-weight:600; padding:6px 14px; border-radius:10px;">
          <i class="${isPdf ? 'fa-solid fa-file-pdf' : 'fa-solid fa-image'}" style="color:${isPdf ? '#ef4444' : '#2563eb'}; font-size:1.1rem;"></i> 
          <span>📄 ดูเอกสารคำสั่งงาน (${fileName})</span>
        </button>
        <button type="button" class="btn btn-sm" onclick="openHomeworkDrawingStudio(true)" style="display:inline-flex; align-items:center; gap:7px; font-weight:700; padding:6px 14px; border-radius:10px; background:linear-gradient(135deg, #d97706, #ea580c); color:#ffffff; border:none; box-shadow:0 2px 8px rgba(234,88,12,0.3);">
          <i class="fa-solid fa-file-pen"></i> 
          <span>ดึงใบงานนี้มาเขียนตอบ / ระบายสีทับ (iPad)</span>
        </button>
      </div>
    `;
  }

  document.getElementById('submit-hw-id').value = hwId;
  if (typeof hwDrawState !== 'undefined') {
    hwDrawState.activeHwId = hwId;
    hwDrawState.sheets = [];
    hwDrawState.currentSheetIndex = 0;
    hwDrawState.shapes = [];
    hwDrawState.selectedShapeId = null;
    hwDrawState.worksheetPdfDoc = null;
    hwDrawState.customBgImage = null;
    hwDrawState.paperType = 'lined';
    hwDrawState.orientation = 'portrait';
    hwDrawState.zoom = 0.75;
    hwDrawState.undoStack = [];
    hwDrawState.redoStack = [];
    if (typeof clearHwDrawLayerOnly === 'function') clearHwDrawLayerOnly();
  }
  document.getElementById('submit-hw-details').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
      <h4 style="font-weight:800; color:#0f172a; font-size:1.2rem; margin:0;">${hw.title}</h4>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <span class="badge badge-blue"><i class="fa-solid fa-award"></i> เต็ม ${hw.maxScore} คะแนน</span>
        <span class="badge badge-yellow"><i class="fa-solid fa-calendar"></i> กำหนดส่ง ${hw.dueDate}</span>
      </div>
    </div>
    <div style="font-size:0.92rem; color:#334155; line-height:1.5; background:#ffffff; padding:10px 14px; border-radius:10px; border:1px solid #e2e8f0;">
      ${hw.desc || 'ไม่มีคำอธิบายเพิ่มเติม'}
    </div>
    ${mediaHtml}
  `;

  document.getElementById('submit-text-answer').value = '';
  clearStudentFileSelection();
  openModal('modal-submit-homework');
}

async function handleStudentHomeworkSubmit(e) {
  e.preventDefault();
  const hwId = document.getElementById('submit-hw-id').value;
  const textAnswer = document.getElementById('submit-text-answer').value.trim();

  // Fallback if input had files directly without going through currentSelectedStudentFiles
  const fileInputEl = document.getElementById('submit-img-file');
  if (currentSelectedStudentFiles.length === 0 && fileInputEl && fileInputEl.files && fileInputEl.files.length > 0) {
    handleStudentFileSelection(fileInputEl);
  }

  const totalFiles = currentSelectedStudentFiles.length;
  if (!textAnswer && totalFiles === 0) {
    showPopupWarning("ยังไม่ได้ระบุคำตอบหรือแนบไฟล์", "กรุณาพิมพ์ข้อความคำตอบ หรือแนบรูปภาพ/ไฟล์ชิ้นงานอย่างน้อย 1 รายการก่อนส่งงาน");
    return;
  }

  const btnSubmit = document.getElementById('btn-do-submit-hw');
  btnSubmit.disabled = true;

  const uploadedUrls = [];
  const uploadedAttachments = [];

  for (let i = 0; i < totalFiles; i++) {
    const item = currentSelectedStudentFiles[i];
    btnSubmit.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> กำลังอัปโหลดไฟล์ที่ ${i + 1}/${totalFiles}...`;
    try {
      const url = await uploadImageFile(item.file);
      if (url) {
        uploadedUrls.push(url);
        uploadedAttachments.push({
          url: url,
          name: item.name || (item.isPdf ? `เอกสาร PDF #${i + 1}` : `รูปชิ้นงาน #${i + 1}`),
          type: item.isPdf ? 'pdf' : 'image',
          size: item.size || 0
        });
      }
    } catch (err) {
      console.error("Error uploading homework file:", err);
    }
  }

  const primaryImageUrl = uploadedUrls[0] || null;

  btnSubmit.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> กำลังบันทึกข้อมูล...`;

  // Save submission non-conflicting key: homework_submissions/{hwId}/{studentId}
  const submissionPath = `homework_submissions/${hwId}/${currentUser.studentId}`;
  
  saveData(submissionPath, {
    studentId: currentUser.studentId,
    studentName: currentUser.name,
    classLevel: currentUser.classLevel || '',
    textAnswer,
    imageUrl: primaryImageUrl,
    imageUrls: uploadedUrls,
    attachments: uploadedAttachments,
    submittedAt: new Date().toLocaleString('th-TH'),
    status: 'submitted'
  }).then(() => {
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = `<i class="fa-solid fa-paper-plane"></i> ยืนยันการส่งงาน`;
    clearStudentFileSelection();
    closeModal('modal-submit-homework');
    showPopupSuccess(
      "ส่งการบ้านเรียบร้อย!",
      totalFiles > 0
        ? `ส่งการบ้านพร้อมแนบไฟล์ชิ้นงานจำนวน ${uploadedAttachments.length} ไฟล์ เข้าสู่ระบบเรียบร้อยแล้ว`
        : "ส่งข้อความคำตอบการบ้านเข้าสู่ระบบเรียบร้อยแล้ว"
    );
    logActivity(`นักเรียน ${currentUser.name} ส่งการบ้านเรียบร้อยแล้ว (${uploadedAttachments.length} ไฟล์)`);
  });
}

// Teacher Grade Submissions
// Teacher Grade Submissions with Classroom Filter
function openGradeSubmissionsModal(hwId) {
  const hw = homeworkData[hwId];
  if (!hw) return;

  const course = coursesData[hw.courseId] || { code: '-', name: 'วิชาทั่วไป' };
  document.getElementById('active-grading-hw-id').value = hwId;
  document.getElementById('grade-hw-subtitle').innerHTML = `
    <span style="color:#60a5fa; font-weight:700;"><i class="fa-solid fa-book"></i> ${course.code || '-'} ${course.name}</span> 
    • <strong style="color:#ffffff;">${hw.title}</strong> 
    • คะแนนเต็ม ${hw.maxScore} คะแนน 
    • กำหนดส่ง ${hw.dueDate}
  `;

  // Populate Classrooms Filter
  const filterSelect = document.getElementById('grade-hw-class-filter');
  const classSet = new Set();

  // Add classes from students who submitted
  const hwSubs = submissionsData[hwId] || {};
  Object.values(hwSubs).forEach(sub => {
    if (sub.classLevel && sub.classLevel.trim()) {
      classSet.add(sub.classLevel.trim().replace(/^"|"$/g, ''));
    }
  });

  // Add target classes from homework definition
  const targets = hw.targetClasses || (hw.targetClass ? hw.targetClass.split(',').map(s => s.trim()) : ['all']);
  if (!targets.includes('all')) {
    targets.forEach(t => classSet.add(t.replace(/^"|"$/g, '')));
  } else {
    // Add all classes from studentsData
    Object.values(studentsData).forEach(s => {
      if (s.classLevel && s.classLevel.trim()) {
        classSet.add(s.classLevel.trim().replace(/^"|"$/g, ''));
      }
    });
  }

  const sortedClasses = Array.from(classSet).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));

  let filterOptions = `<option value="all">-- แสดงทุกห้องเรียน (${Object.keys(hwSubs).length} คนส่ง) --</option>`;
  sortedClasses.forEach(c => {
    const inClassCount = Object.values(hwSubs).filter(s => {
      const sClass = (s.classLevel || '').trim().replace(/^"|"$/g, '');
      return sClass === c;
    }).length;
    filterOptions += `<option value="${c}">ห้อง ${c} (ส่งแล้ว ${inClassCount} คน)</option>`;
  });

  filterSelect.innerHTML = filterOptions;
  filterSelect.value = 'all';

  renderGradeSubmissionsTable();
  openModal('modal-grade-submissions');
}

function renderGradeSubmissionsTable() {
  const hwId = document.getElementById('active-grading-hw-id').value;
  if (!hwId) return;

  const hw = homeworkData[hwId];
  if (!hw) return;

  const selectedClass = document.getElementById('grade-hw-class-filter').value;
  const tbody = document.getElementById('grade-submissions-body');
  const statsContainer = document.getElementById('grade-hw-stats-pill');

  const hwSubs = submissionsData[hwId] || {};
  let studentKeys = Object.keys(hwSubs);

  // Filter submissions by selected classroom
  if (selectedClass !== 'all') {
    studentKeys = studentKeys.filter(sId => {
      const sub = hwSubs[sId];
      const sClass = (sub.classLevel || '').trim().replace(/^"|"$/g, '');
      return sClass === selectedClass;
    });
  }

  // Calculate submission & grading statistics
  const totalSubmissions = studentKeys.length;
  let gradedCount = 0;
  studentKeys.forEach(sId => {
    if (hwSubs[sId].score !== undefined && hwSubs[sId].score !== '') {
      gradedCount++;
    }
  });
  const pendingCount = totalSubmissions - gradedCount;

  // Render stats pills
  if (statsContainer) {
    statsContainer.innerHTML = `
      <span class="badge badge-blue" style="font-size:0.82rem; font-weight:700; padding:5px 10px;">
        <i class="fa-solid fa-users"></i> ส่งงานแล้ว ${totalSubmissions} คน
      </span>
      <span class="badge badge-green" style="font-size:0.82rem; font-weight:700; padding:5px 10px;">
        <i class="fa-solid fa-check-double"></i> ตรวจแล้ว ${gradedCount} คน
      </span>
      ${pendingCount > 0 ? `
        <span class="badge badge-yellow" style="font-size:0.82rem; font-weight:700; padding:5px 10px;">
          <i class="fa-solid fa-hourglass-half"></i> รอตรวจ ${pendingCount} คน
        </span>
      ` : ''}
    `;
  }

  if (studentKeys.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align:center; padding:30px 20px;" class="text-muted">
          <i class="fa-regular fa-folder-open" style="font-size:2rem; margin-bottom:8px; display:block; color:#94a3b8;"></i>
          ${selectedClass === 'all' ? 'ยังไม่มีนักเรียนส่งงานชิ้นนี้' : `ยังไม่มีนักเรียนห้อง ${selectedClass} ส่งงานชิ้นนี้`}
        </td>
      </tr>
    `;
    return;
  }

  // Sort by student name / room
  studentKeys.sort((a, b) => {
    const subA = hwSubs[a];
    const subB = hwSubs[b];
    return (subA.studentName || '').localeCompare(subB.studentName || '', 'th');
  });

  let html = '';
  studentKeys.forEach((studentId, idx) => {
    const sub = hwSubs[studentId];
    const currentScore = sub.score !== undefined ? sub.score : '';
    const currentComment = sub.comment !== undefined ? sub.comment : '';
    const isGraded = sub.score !== undefined && sub.score !== '';

    html += `
      <tr style="${isGraded ? 'background:rgba(240, 253, 244, 0.4);' : ''}">
        <td style="text-align:center; font-weight:700; color:#64748b;">${idx + 1}</td>
        <td>
          <div style="font-weight:700; color:#0f172a;">${sub.studentName}</div>
          <div style="font-size:0.8rem; color:var(--text-muted); font-family:monospace;">รหัส: ${sub.studentId}</div>
        </td>
        <td style="text-align:center;">
          <span class="badge badge-yellow" style="font-weight:700; padding:3px 8px; font-size:0.8rem;">
            ห้อง ${sub.classLevel || '-'}
          </span>
        </td>
        <td style="font-size:0.84rem; color:#475569; white-space:nowrap;">
          <i class="fa-regular fa-calendar-check" style="color:var(--primary);"></i> ${sub.submittedAt}
        </td>
        <td>
          <div style="font-size:0.9rem; color:#1e293b; max-width:280px; word-break:break-word;">
            ${sub.textAnswer ? sub.textAnswer : '<span style="color:#94a3b8; font-style:italic;">(ไม่มีข้อความ)</span>'}
          </div>
          ${(() => {
            const atts = getHomeworkSubmissionAttachments(sub);
            if (atts.length === 0) return '';
            const safeStudentName = (sub.studentName || 'นักเรียน').replace(/'/g, "\\'");
            return `
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                ${atts.map((att, aIdx) => {
                  const isPdf = att.type === 'pdf' || isPdfUrlOrFile(att.url);
                  const safeUrl = att.url.replace(/'/g, "\\'");
                  const label = atts.length > 1 ? (isPdf ? `PDF #${aIdx + 1}` : `รูปที่ ${aIdx + 1}`) : (isPdf ? 'ดูไฟล์ PDF' : 'ดูรูปชิ้นงาน');
                  const modalTitle = `${safeStudentName} - ${att.name ? att.name.replace(/'/g, "\\'") : label} (${aIdx + 1}/${atts.length})`;
                  if (!isPdf) {
                    return `
                      <div onclick="showPDFPreviewModal('${safeUrl}', '${modalTitle}')" title="คลิกเพื่อดูรูปขยาย (${label})" style="display:inline-flex; align-items:center; gap:6px; padding:4px 8px 4px 4px; background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; cursor:pointer; transition:all 0.15s;">
                        <img src="${att.url}" alt="${label}" style="width:32px; height:32px; object-fit:cover; border-radius:6px; border:1px solid #93c5fd; background:#0f172a;">
                        <span style="font-size:0.78rem; font-weight:700; color:#1d4ed8;"><i class="fa-solid fa-magnifying-glass-plus"></i> ${label}</span>
                      </div>
                    `;
                  } else {
                    return `
                      <button type="button" class="btn btn-sm btn-outline-danger" style="border-radius:8px; font-weight:700; font-size:0.78rem; padding:4px 10px;" onclick="showPDFPreviewModal('${safeUrl}', '${modalTitle}')">
                        <i class="fa-solid fa-file-pdf"></i> ${label}
                      </button>
                    `;
                  }
                }).join('')}
              </div>
            `;
          })()}
        </td>
        <td style="text-align:center;">
          <div style="display:flex; align-items:center; justify-content:center; gap:4px;">
            <input type="number" id="grade-score-${hwId}-${studentId}" class="form-control" style="padding:6px 8px; width:80px; text-align:center; font-weight:800; font-size:1rem; border-radius:8px; ${isGraded ? 'border-color:#10b981; color:#059669;' : 'border-color:#cbd5e1;'}" min="0" max="${hw.maxScore}" step="0.5" value="${currentScore}" placeholder="0">
            <span style="font-size:0.82rem; color:#64748b; font-weight:600;">/ ${hw.maxScore}</span>
          </div>
        </td>
        <td>
          <input type="text" id="grade-comment-${hwId}-${studentId}" class="form-control" style="padding:6px 10px; border-radius:8px; font-size:0.88rem;" placeholder="ข้อเสนอแนะ..." value="${currentComment}">
        </td>
        <td style="text-align:center;">
          <div style="display:flex; align-items:center; justify-content:center; gap:6px;">
            <button type="button" class="btn btn-sm ${isGraded ? 'btn-success' : 'btn-primary'}" style="border-radius:8px; font-weight:700; padding:6px 10px;" onclick="saveSubmissionGrade('${hwId}', '${studentId}')" title="บันทึกผลการตรวจ">
              <i class="fa-solid fa-check"></i> บันทึก
            </button>
            <button type="button" class="btn btn-sm btn-outline-danger" style="border-radius:8px; padding:6px 9px;" onclick="deleteStudentSubmission('${hwId}', '${studentId}', '${(sub.studentName || 'นักเรียน').replace(/'/g, "\\'")}')" title="ลบงานนี้เพื่อให้นักเรียนส่งใหม่">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
}

function saveSubmissionGrade(hwId, studentId) {
  const scoreVal = document.getElementById(`grade-score-${hwId}-${studentId}`).value;
  const commentVal = document.getElementById(`grade-comment-${hwId}-${studentId}`).value.trim();

  if (scoreVal === '') {
    showPopupWarning("กรุณากรอกคะแนน", "กรุณากรอกคะแนนตัวเลขให้ถูกต้องก่อนบันทึก");
    return;
  }

  const scoreNum = parseFloat(scoreVal);
  const hw = homeworkData[hwId];
  if (hw && scoreNum > hw.maxScore) {
    showPopupWarning("คะแนนเกินกำหนด", `คะแนนที่กรอก (${scoreNum}) เกินคะแนนเต็มของการบ้าน (${hw.maxScore} คะแนน)`);
    return;
  }

  updateData(`homework_submissions/${hwId}/${studentId}`, {
    score: scoreNum,
    comment: commentVal,
    gradedAt: new Date().toLocaleString('th-TH'),
    gradedBy: currentUser.name
  }).then(() => {
    // Update local memory
    if (submissionsData[hwId] && submissionsData[hwId][studentId]) {
      submissionsData[hwId][studentId].score = scoreNum;
      submissionsData[hwId][studentId].comment = commentVal;
    }
    showPopupSuccess("บันทึกคะแนนเรียบร้อย", "บันทึกผลการตรวจชิ้นงานเรียบร้อยแล้ว");
    renderGradeSubmissionsTable();
  });
}

function deleteStudentSubmission(hwId, studentId, studentName = 'นักเรียน') {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์ลบประวัติการส่งงาน");
    return;
  }

  showPopupConfirm(
    "ยืนยันลบการส่งงาน",
    `คุณต้องการลบงานที่ส่งของ "${studentName}" ใช่หรือไม่?\n\n(เมื่อลบแล้ว นักเรียนจะสามารถกดส่งงานชิ้นนี้ใหม่ได้ทันที)`,
    "ลบงานและให้ส่งใหม่",
    "warning"
  ).then((confirmed) => {
    if (confirmed) {
      deleteData(`homework_submissions/${hwId}/${studentId}`).then(() => {
        // Remove from local memory
        if (submissionsData[hwId] && submissionsData[hwId][studentId]) {
          delete submissionsData[hwId][studentId];
        }

        showPopupSuccess("ลบงานสำเร็จ!", `ลบประวัติการส่งงานของ ${studentName} เรียบร้อยแล้ว (นักเรียนสามารถส่งงานใหม่ได้ทันที)`);
        logActivity(`ลบงานส่งของนักเรียน: ${studentName} (รหัส ${studentId}) เพื่อให้ส่งใหม่`);

        // Re-render grading table, courses list, and dashboard
        renderGradeSubmissionsTable();
        renderCoursesList();
        renderDashboard();
      });
    }
  });
}


/* -------------------------------------------------------------
   7. QUIZ / EXAM BUILDER & RUNNER
------------------------------------------------------------- */
function isPdfUrlOrFile(urlOrName) {
  if (!urlOrName || typeof urlOrName !== 'string') return false;
  return urlOrName.includes('application/pdf') || 
         urlOrName.toLowerCase().endsWith('.pdf') || 
         urlOrName.toLowerCase().includes('.pdf?') ||
         urlOrName.startsWith('data:application/pdf');
}

function getQuestionAttachmentItems(q) {
  if (!q) return [];
  if (Array.isArray(q.attachmentItems)) {
    return q.attachmentItems;
  }
  
  const list = [];
  // 1. Check attachments array
  if (Array.isArray(q.attachments)) {
    q.attachments.forEach(att => {
      if (typeof att === 'string' && att.trim()) {
        list.push({ url: att.trim(), type: isPdfUrlOrFile(att) ? 'pdf' : 'image', name: isPdfUrlOrFile(att) ? 'เอกสาร PDF ประกอบโจทย์' : 'รูปภาพประกอบโจทย์', file: null });
      } else if (att && typeof att === 'object' && att.url && att.url.trim()) {
        list.push({
          url: att.url.trim(),
          type: att.type || (isPdfUrlOrFile(att.url) ? 'pdf' : 'image'),
          name: att.name || (isPdfUrlOrFile(att.url) ? 'เอกสาร PDF ประกอบโจทย์' : 'รูปภาพประกอบโจทย์'),
          file: null
        });
      }
    });
  }

  // 2. Check imageUrls array
  if (Array.isArray(q.imageUrls)) {
    q.imageUrls.forEach(u => {
      if (u && typeof u === 'string' && u.trim()) {
        const cleanUrl = u.trim();
        if (!list.some(it => it.url === cleanUrl)) {
          list.push({ url: cleanUrl, type: isPdfUrlOrFile(cleanUrl) ? 'pdf' : 'image', name: '', file: null });
        }
      }
    });
  } else if (q.imageUrl && typeof q.imageUrl === 'string' && q.imageUrl.trim()) {
    const cleanUrl = q.imageUrl.trim();
    if (!list.some(it => it.url === cleanUrl)) {
      list.push({ url: cleanUrl, type: isPdfUrlOrFile(cleanUrl) ? 'pdf' : 'image', name: '', file: null });
    }
  }

  // 3. Check pdfUrl string
  if (q.pdfUrl && typeof q.pdfUrl === 'string' && q.pdfUrl.trim()) {
    const cleanPdf = q.pdfUrl.trim();
    if (!list.some(it => it.url === cleanPdf)) {
      list.push({ url: cleanPdf, type: 'pdf', name: 'เอกสาร PDF ประกอบโจทย์', file: null });
    }
  }

  return list;
}

// Backward-compatibility alias
function getQuestionImageItems(q) {
  return getQuestionAttachmentItems(q);
}

function syncQuestionBuilderState(isEdit = false) {
  const prefix = isEdit ? 'edit-builder' : 'builder';
  const list = isEdit ? editQuizQuestionsList : quizQuestionsList;
  const typeSelectId = isEdit ? 'edit-quiz-type' : 'quiz-type';
  const typeSelectEl = document.getElementById(typeSelectId);
  const overallQuizType = typeSelectEl ? typeSelectEl.value : '4';
  const choiceCount = overallQuizType === '5' ? 5 : 4;

  list.forEach((q, i) => {
    const qTypeEl = document.getElementById(`${prefix}-qtype-${i}`);
    if (qTypeEl) q.qType = qTypeEl.value;

    const qInput = document.getElementById(`${prefix}-question-${i}`);
    if (qInput) q.question = qInput.value;

    const sampleAnsEl = document.getElementById(`${prefix}-sample-answer-${i}`);
    if (sampleAnsEl) q.sampleAnswer = sampleAnsEl.value;

    const expEl = document.getElementById(`${prefix}-explanation-${i}`);
    if (expEl) q.explanation = expEl.value;

    const correctRadios = document.getElementsByName(`${prefix}-correct-${i}`);
    correctRadios.forEach((r, idx) => {
      if (r.checked) q.correctIndex = idx;
    });

    if (!q.options) q.options = [];
    for (let c = 0; c < choiceCount; c++) {
      const optEl = document.getElementById(`${prefix}-option-${i}-${c}`);
      if (optEl) q.options[c] = optEl.value;
    }
  });
}

function onQuestionTypeChange(qIndex, newType, isEdit = false) {
  syncQuestionBuilderState(isEdit);
  const list = isEdit ? editQuizQuestionsList : quizQuestionsList;
  if (list[qIndex]) {
    list[qIndex].qType = newType;
  }
  if (isEdit) {
    renderEditQuizQuestionsBuilder();
  } else {
    renderQuizQuestionsBuilder();
  }
}

function onQuestionFilesSelected(qIndex, inputEl, isEdit = false) {
  if (!inputEl.files || inputEl.files.length === 0) return;

  syncQuestionBuilderState(isEdit);
  const list = isEdit ? editQuizQuestionsList : quizQuestionsList;
  const q = list[qIndex];
  if (!q) return;
  if (!Array.isArray(q.attachmentItems)) {
    q.attachmentItems = getQuestionAttachmentItems(q);
  }

  let validAdded = 0;
  Array.from(inputEl.files).forEach(file => {
    const isImage = file.type && file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (isImage || isPdf) {
      const previewUrl = URL.createObjectURL(file);
      q.attachmentItems.push({
        url: previewUrl,
        type: isPdf ? 'pdf' : 'image',
        name: file.name,
        file: file
      });
      validAdded++;
    }
  });

  if (validAdded === 0) {
    showPopupWarning("ประเภทไฟล์ไม่ถูกต้อง", "ระบบรองรับเฉพาะไฟล์รูปภาพ (JPG, PNG, WebP) หรือเอกสาร PDF เท่านั้น");
  }

  inputEl.value = '';

  if (isEdit) {
    renderEditQuizQuestionsBuilder();
  } else {
    renderQuizQuestionsBuilder();
  }
}

// Backward-compatibility alias
function onQuestionImagesSelected(qIndex, inputEl, isEdit = false) {
  onQuestionFilesSelected(qIndex, inputEl, isEdit);
}

function removeQuestionAttachmentItem(qIndex, attIndex, isEdit = false) {
  syncQuestionBuilderState(isEdit);
  const list = isEdit ? editQuizQuestionsList : quizQuestionsList;
  const q = list[qIndex];
  if (!q) return;
  if (!Array.isArray(q.attachmentItems)) {
    q.attachmentItems = getQuestionAttachmentItems(q);
  }

  q.attachmentItems.splice(attIndex, 1);

  if (isEdit) {
    renderEditQuizQuestionsBuilder();
  } else {
    renderQuizQuestionsBuilder();
  }
}

// Backward-compatibility alias
function removeQuestionImageItem(qIndex, imgIndex, isEdit = false) {
  removeQuestionAttachmentItem(qIndex, imgIndex, isEdit);
}

function renderQuestionBuilderCard(q, qIndex, isEdit = false) {
  const prefix = isEdit ? 'edit-builder' : 'builder';
  const removeFn = isEdit ? `removeEditQuizQuestionItem(${qIndex})` : `removeQuizQuestionItem(${qIndex})`;
  const typeSelectId = isEdit ? 'edit-quiz-type' : 'quiz-type';
  const typeSelectEl = document.getElementById(typeSelectId);
  const overallQuizType = typeSelectEl ? typeSelectEl.value : '4';
  
  let qType = q.qType;
  if (!qType) {
    qType = (overallQuizType === 'subjective') ? 'subjective' : 'choice';
  }

  const choiceCount = overallQuizType === '5' ? 5 : 4;
  const choiceLabels = choiceCount === 5 ? ['ก', 'ข', 'ค', 'ง', 'จ'] : ['ก', 'ข', 'ค', 'ง'];

  const attachmentItems = getQuestionAttachmentItems(q);
  q.attachmentItems = attachmentItems;
  const attCount = attachmentItems.length;

  return `
    <div class="quiz-question-card" id="${prefix}-qcard-${qIndex}">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <h5 style="font-weight:700; color:var(--primary); margin:0;">ข้อที่ ${qIndex + 1}</h5>
          <select id="${prefix}-qtype-${qIndex}" class="form-control" style="width:auto; padding:4px 10px; font-size:0.84rem; font-weight:700; border-radius:8px;" onchange="onQuestionTypeChange(${qIndex}, this.value, ${isEdit})">
            <option value="choice" ${qType === 'choice' ? 'selected' : ''}>ปรนัย (เลือกตอบ)</option>
            <option value="subjective" ${qType === 'subjective' ? 'selected' : ''}>อัตนัย (เขียน/พิมพ์ตอบ)</option>
          </select>
        </div>
        ${((isEdit ? editQuizQuestionsList : quizQuestionsList).length > 1) ? `
          <button type="button" class="btn btn-sm btn-danger" onclick="${removeFn}" style="border-radius:8px; padding:4px 10px; font-size:0.82rem;">
            <i class="fa-solid fa-trash"></i> ลบข้อนี้
          </button>
        ` : ''}
      </div>

      <div class="form-group" style="margin-bottom:10px;">
        <label class="form-label">คำถาม ข้อที่ ${qIndex + 1} *</label>
        <textarea id="${prefix}-question-${qIndex}" class="form-control" style="padding:10px 14px; min-height:60px;" required placeholder="กรอกข้อความคำถาม...">${q.question ? q.question.replace(/"/g, '&quot;') : ''}</textarea>
      </div>

      <!-- Question Multi-Attachment UI (Images & PDF Documents) -->
      <div class="form-group" style="margin-bottom:14px;">
        <input type="file" id="${prefix}-att-${qIndex}" accept="image/*,application/pdf,.pdf" multiple style="display:none;" onchange="onQuestionFilesSelected(${qIndex}, this, ${isEdit})">
        
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; flex-wrap:wrap; gap:6px;">
          <label class="form-label" style="font-size:0.85rem; font-weight:700; color:#334155; margin-bottom:0;">
            <i class="fa-solid fa-paperclip" style="color:var(--primary);"></i> ไฟล์แนบประกอบโจทย์ ${attCount > 0 ? `(${attCount} ไฟล์ - รูปภาพ / PDF)` : '(ไม่บังคับ - รูปภาพ หรือ PDF)'}
          </label>
          ${attCount > 0 ? `
            <button type="button" class="btn btn-sm btn-outline-primary" onclick="document.getElementById('${prefix}-att-${qIndex}').click()" style="border-radius:8px; font-weight:700; font-size:0.78rem; padding:3px 10px; display:inline-flex; align-items:center; gap:5px;">
              <i class="fa-solid fa-plus"></i> เพิ่มไฟล์รูป/PDF อีก
            </button>
          ` : ''}
        </div>

        ${attCount > 0 ? `
          <div class="builder-attachments-gallery-grid">
            ${attachmentItems.map((item, aIdx) => {
              const isPdf = item.type === 'pdf' || isPdfUrlOrFile(item.url) || (item.name && item.name.toLowerCase().endsWith('.pdf'));
              const fileDisplayName = item.name || (isPdf ? `เอกสาร PDF #${aIdx + 1}` : `รูปภาพ #${aIdx + 1}`);

              if (isPdf) {
                return `
                  <div class="builder-pdf-card">
                    <div class="builder-pdf-card-top" onclick="showPDFPreviewModal('${item.url}', '${fileDisplayName.replace(/'/g, "\\'")}')" title="คลิกเพื่อเปิดอ่านเอกสาร PDF">
                      <div class="builder-pdf-icon-wrap">
                        <i class="fa-solid fa-file-pdf"></i>
                      </div>
                      <div class="builder-pdf-name-text">${fileDisplayName}</div>
                      <span class="builder-att-badge-pdf"><i class="fa-solid fa-file-pdf"></i> PDF</span>
                    </div>
                    <div class="builder-attachment-card-footer">
                      <button type="button" class="btn-builder-att-action btn-zoom" onclick="showPDFPreviewModal('${item.url}', '${fileDisplayName.replace(/'/g, "\\'")}')" title="เปิดอ่าน PDF">
                        <i class="fa-solid fa-book-open"></i> เปิดอ่าน
                      </button>
                      <button type="button" class="btn-builder-att-action btn-del" onclick="removeQuestionAttachmentItem(${qIndex}, ${aIdx}, ${isEdit})" title="ลบไฟล์นี้">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                `;
              } else {
                return `
                  <div class="builder-image-card">
                    <div class="builder-image-thumb-wrap">
                      <img src="${item.url}" class="builder-image-thumb-grid" alt="รูปที่ ${aIdx + 1}" onclick="showPDFPreviewModal('${item.url}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qIndex + 1} (รูปที่ ${aIdx + 1}/${attCount})')" title="คลิกเพื่อดูรูปขนาดเต็ม">
                      <span class="builder-img-number-badge">${aIdx + 1}</span>
                    </div>
                    <div class="builder-attachment-card-footer">
                      <button type="button" class="btn-builder-att-action btn-zoom" onclick="showPDFPreviewModal('${item.url}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qIndex + 1} (รูปที่ ${aIdx + 1}/${attCount})')" title="ดูภาพขยาย">
                        <i class="fa-solid fa-magnifying-glass-plus"></i>
                      </button>
                      <button type="button" class="btn-builder-att-action btn-del" onclick="removeQuestionAttachmentItem(${qIndex}, ${aIdx}, ${isEdit})" title="ลบรูปนี้">
                        <i class="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                `;
              }
            }).join('')}

            <div class="builder-image-add-card" onclick="document.getElementById('${prefix}-att-${qIndex}').click()" title="เพิ่มรูปภาพหรือไฟล์ PDF เพิ่มเติม">
              <i class="fa-solid fa-cloud-arrow-up" style="font-size:1.3rem; color:#3b82f6;"></i>
              <span style="font-size:0.76rem; font-weight:700; color:#1d4ed8; margin-top:4px;">+ เพิ่มรูป/PDF</span>
            </div>
          </div>
        ` : `
          <div class="builder-image-empty-dropzone" onclick="document.getElementById('${prefix}-att-${qIndex}').click()">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <div class="empty-dropzone-icon">
                <i class="fa-solid fa-file-circle-plus"></i>
              </div>
              <div>
                <div style="font-weight:700; font-size:0.86rem; color:#1e293b;">
                  คลิกเพื่อแนบไฟล์ประกอบโจทย์ (รูปภาพ หรือ เอกสาร PDF)
                </div>
                <div style="font-size:0.76rem; color:#64748b; margin-top:2px;">
                  รองรับไฟล์ PDF (เอกสาร/โจทย์ยาว) และรูปภาพ JPG, PNG (แผนผัง, Code, กราฟ)
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-outline-primary" style="border-radius:8px; font-weight:700; font-size:0.8rem; padding:4px 12px; pointer-events:none;">
              <i class="fa-solid fa-upload"></i> เลือกไฟล์
            </button>
          </div>
        `}
      </div>

      ${qType === 'subjective' ? `
        <!-- Subjective Question Fields -->
        <div style="background:#fefce8; border:1px solid #fef08a; border-radius:10px; padding:12px 14px; margin-bottom:12px;">
          <div style="font-weight:700; color:#854d0e; font-size:0.88rem; margin-bottom:6px;">
            <i class="fa-solid fa-lightbulb"></i> แนวคำตอบเฉลย / ประเด็นสำคัญ (Model Answer):
          </div>
          <textarea id="${prefix}-sample-answer-${qIndex}" class="form-control" style="padding:8px 12px; font-size:0.88rem; min-height:60px;" placeholder="กรอกแนวคำตอบที่ถูกต้องหรือคีย์เวิร์ดสำคัญ (สำหรับแสดงในเฉลยให้นักเรียน)...">${q.sampleAnswer ? q.sampleAnswer.replace(/"/g, '&quot;') : (q.explanation ? q.explanation.replace(/"/g, '&quot;') : '')}</textarea>
        </div>
      ` : `
        <!-- Multiple Choice Fields -->
        <div style="margin-bottom:10px; font-weight:600; font-size:0.92rem; color:#334155;">
          ตัวเลือกคำตอบ (ทำเครื่องหมาย <i class="fa-solid fa-circle-dot" style="color:var(--primary);"></i> เลือกคำตอบที่ถูกต้อง):
        </div>
        ${choiceLabels.map((label, cIndex) => {
          const isCorrect = (q.correctIndex === cIndex);
          const choiceVal = (q.options && q.options[cIndex]) ? q.options[cIndex].replace(/"/g, '&quot;') : '';
          return `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
              <input type="radio" name="${prefix}-correct-${qIndex}" value="${cIndex}" ${isCorrect ? 'checked' : ''} style="width:20px; height:20px; accent-color:var(--primary);">
              <span style="font-weight:700; width:24px; color:#1e293b;">${label}.</span>
              <input type="text" id="${prefix}-option-${qIndex}-${cIndex}" class="form-control" style="padding-left:14px;" value="${choiceVal}" placeholder="ข้อความตัวเลือก ${label}" required>
            </div>
          `;
        }).join('')}
      `}

      <div class="form-group" style="margin-top:10px; margin-bottom:0;">
        <label class="form-label" style="font-size:0.84rem; color:#64748b;">คำอธิบายเฉลยเพิ่มเติม (Explanation - ไม่บังคับ)</label>
        <input type="text" id="${prefix}-explanation-${qIndex}" class="form-control" style="padding-left:14px; font-size:0.88rem;" value="${q.explanation ? q.explanation.replace(/"/g, '&quot;') : ''}" placeholder="เหตุผลหรือคำอธิบายเพิ่มเติม...">
      </div>
    </div>
  `;
}

function renderQuizQuestionsBuilder() {
  const container = document.getElementById('quiz-questions-builder-container');
  if (!container) return;
  let html = '';
  quizQuestionsList.forEach((q, qIndex) => {
    html += renderQuestionBuilderCard(q, qIndex, false);
  });
  container.innerHTML = html;
}

function addQuizQuestionItem() {
  syncQuestionBuilderState(false);
  const overallType = document.getElementById('quiz-type') ? document.getElementById('quiz-type').value : '4';
  const defaultQType = (overallType === 'subjective') ? 'subjective' : 'choice';
  quizQuestionsList.push({ qType: defaultQType, question: '', attachmentItems: [], options: ['', '', '', '', ''], correctIndex: 0, sampleAnswer: '', points: 1, explanation: '' });
  renderQuizQuestionsBuilder();
}

function removeQuizQuestionItem(index) {
  syncQuestionBuilderState(false);
  quizQuestionsList.splice(index, 1);
  renderQuizQuestionsBuilder();
}

function openCreateQuizModal() {
  const defaultType = '4';
  const typeSelect = document.getElementById('quiz-type');
  if (typeSelect) typeSelect.value = defaultType;

  quizQuestionsList = [{ qType: 'choice', question: '', attachmentItems: [], options: ['', '', '', '', ''], correctIndex: 0, sampleAnswer: '', points: 1, explanation: '' }];
  document.getElementById('quiz-title').value = '';
  document.getElementById('quiz-duration').value = 15;
  document.getElementById('quiz-pass-score').value = 50;

  const courseSelect = document.getElementById('quiz-course-id');
  const courseId = courseSelect ? courseSelect.value : '';
  renderTargetClassChips('quiz-target-chips-container', courseId, ['all']);

  renderQuizQuestionsBuilder();
  openModal('modal-create-quiz');
}

async function saveQuizForm(e) {
  e.preventDefault();
  const courseId = document.getElementById('quiz-course-id').value;
  const targetClasses = getSelectedTargetClasses('quiz-target-chips-container');
  const targetClass = targetClasses.join(', ');
  const title = document.getElementById('quiz-title').value.trim();
  const type = document.getElementById('quiz-type').value;
  const duration = parseInt(document.getElementById('quiz-duration').value) || 15;
  const passScore = parseInt(document.getElementById('quiz-pass-score').value) || 50;

  // Count pending files to upload
  let totalPendingFiles = 0;
  quizQuestionsList.forEach(q => {
    const items = getQuestionAttachmentItems(q);
    items.forEach(item => {
      if (item.file) totalPendingFiles++;
    });
  });

  if (totalPendingFiles > 0 && typeof Swal !== 'undefined') {
    Swal.fire({
      title: 'กำลังอัปโหลดไฟล์แนบ...',
      text: `ระบบกำลังบีบอัดและอัปโหลดไฟล์แนบประกอบโจทย์ (${totalPendingFiles} ไฟล์) ขึ้นระบบ Cloud`,
      allowOutsideClick: false,
      didOpen: () => { Swal.showLoading(); }
    });
  }

  const compiledQuestions = [];

  for (let i = 0; i < quizQuestionsList.length; i++) {
    const qTypeEl = document.getElementById(`builder-qtype-${i}`);
    const qType = qTypeEl ? qTypeEl.value : 'choice';
    const qText = document.getElementById(`builder-question-${i}`).value.trim();
    const expText = document.getElementById(`builder-explanation-${i}`) ? document.getElementById(`builder-explanation-${i}`).value.trim() : '';

    const items = getQuestionAttachmentItems(quizQuestionsList[i]);
    const finalAttachments = [];
    const finalImageUrls = [];
    let firstPdfUrl = '';

    for (const item of items) {
      let finalUrl = '';
      if (item.file) {
        try {
          finalUrl = await uploadImageFile(item.file);
        } catch (err) {
          console.error("Error uploading question attachment file:", err);
        }
      } else if (item.url && (item.url.startsWith('http') || item.url.startsWith('data:'))) {
        finalUrl = item.url;
      }

      if (finalUrl) {
        const isPdf = item.type === 'pdf' || isPdfUrlOrFile(finalUrl) || (item.name && item.name.toLowerCase().endsWith('.pdf'));
        const attObj = {
          url: finalUrl,
          type: isPdf ? 'pdf' : 'image',
          name: item.name || (isPdf ? 'เอกสาร PDF ประกอบโจทย์' : 'รูปภาพประกอบโจทย์')
        };
        finalAttachments.push(attObj);

        if (isPdf) {
          if (!firstPdfUrl) firstPdfUrl = finalUrl;
        } else {
          finalImageUrls.push(finalUrl);
        }
      }
    }

    const firstImageUrl = finalImageUrls[0] || '';

    if (qType === 'subjective') {
      const sampleAns = document.getElementById(`builder-sample-answer-${i}`) ? document.getElementById(`builder-sample-answer-${i}`).value.trim() : '';
      compiledQuestions.push({
        id: i + 1,
        qType: 'subjective',
        question: qText,
        imageUrl: firstImageUrl,
        imageUrls: finalImageUrls,
        pdfUrl: firstPdfUrl,
        attachments: finalAttachments,
        sampleAnswer: sampleAns,
        explanation: expText || sampleAns,
        points: 1
      });
    } else {
      const correctRadios = document.getElementsByName(`builder-correct-${i}`);
      let selectedCorrectIndex = 0;
      correctRadios.forEach((r, idx) => {
        if (r.checked) selectedCorrectIndex = idx;
      });

      const choiceCount = type === '5' ? 5 : 4;
      const optionsArr = [];
      for (let c = 0; c < choiceCount; c++) {
        const optInput = document.getElementById(`builder-option-${i}-${c}`);
        optionsArr.push(optInput ? optInput.value.trim() : '');
      }

      compiledQuestions.push({
        id: i + 1,
        qType: 'choice',
        question: qText,
        imageUrl: firstImageUrl,
        imageUrls: finalImageUrls,
        pdfUrl: firstPdfUrl,
        attachments: finalAttachments,
        options: optionsArr,
        correctIndex: selectedCorrectIndex,
        explanation: expText,
        points: 1
      });
    }
  }

  pushData('quizzes', {
    courseId,
    targetClasses,
    targetClass,
    title,
    type,
    duration,
    passScore,
    questions: compiledQuestions,
    isOpen: true,
    createdAt: new Date().toISOString(),
    createdBy: currentUser.name
  }).then(() => {
    closeModal('modal-create-quiz');
    showPopupSuccess("สร้างแบบทดสอบสำเร็จ!", `สร้างแบบทดสอบ ${title} เรียบร้อยแล้ว`);
    logActivity(`สร้างแบบทดสอบใหม่: ${title}`);
  });
}

function openEditQuizModal(quizId) {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์แก้ไขแบบทดสอบ");
    return;
  }
  const quiz = quizzesData[quizId];
  if (!quiz) return;

  document.getElementById('edit-quiz-id').value = quizId;
  
  // Populate Course dropdown
  const courseSelect = document.getElementById('edit-quiz-course-id');
  if (courseSelect) {
    let options = '';
    Object.keys(coursesData).forEach(cId => {
      const c = coursesData[cId];
      options += `<option value="${cId}">${c.code} ${c.name} (${c.level})</option>`;
    });
    courseSelect.innerHTML = options || `<option value="">-- เลือกรายวิชา --</option>`;
    courseSelect.value = quiz.courseId || '';
  }

  // Populate Target Classrooms
  const selectedClasses = quiz.targetClasses || (quiz.targetClass ? quiz.targetClass.split(',').map(s => s.trim()) : ['all']);
  renderTargetClassChips('edit-quiz-target-chips-container', quiz.courseId, selectedClasses);

  document.getElementById('edit-quiz-title').value = quiz.title || '';
  document.getElementById('edit-quiz-type').value = quiz.type || '4';
  document.getElementById('edit-quiz-duration').value = quiz.duration || 15;
  document.getElementById('edit-quiz-pass-score').value = quiz.passScore || 50;

  // Load Questions with Multi-Attachment normalization
  if (quiz.questions && Array.isArray(quiz.questions) && quiz.questions.length > 0) {
    editQuizQuestionsList = quiz.questions.map(q => {
      const copy = JSON.parse(JSON.stringify(q));
      copy.attachmentItems = getQuestionAttachmentItems(q);
      return copy;
    });
  } else {
    editQuizQuestionsList = [{ qType: 'choice', question: '', attachmentItems: [], options: ['', '', '', '', ''], correctIndex: 0, sampleAnswer: '', points: 1, explanation: '' }];
  }

  renderEditQuizQuestionsBuilder();
  openModal('modal-edit-quiz');
}

let editQuizQuestionsList = [];

function renderEditQuizQuestionsBuilder() {
  const container = document.getElementById('edit-quiz-questions-builder-container');
  if (!container) return;
  let html = '';
  editQuizQuestionsList.forEach((q, qIndex) => {
    html += renderQuestionBuilderCard(q, qIndex, true);
  });
  container.innerHTML = html;
}

function addEditQuizQuestionItem() {
  syncQuestionBuilderState(true);
  const overallType = document.getElementById('edit-quiz-type') ? document.getElementById('edit-quiz-type').value : '4';
  const defaultQType = (overallType === 'subjective') ? 'subjective' : 'choice';
  editQuizQuestionsList.push({ qType: defaultQType, question: '', attachmentItems: [], options: ['', '', '', '', ''], correctIndex: 0, sampleAnswer: '', points: 1, explanation: '' });
  renderEditQuizQuestionsBuilder();
}

function removeEditQuizQuestionItem(index) {
  syncQuestionBuilderState(true);
  editQuizQuestionsList.splice(index, 1);
  renderEditQuizQuestionsBuilder();
}

async function saveEditQuizForm(e) {
  e.preventDefault();
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์แก้ไขแบบทดสอบ");
    return;
  }

  const quizId = document.getElementById('edit-quiz-id').value;
  const courseId = document.getElementById('edit-quiz-course-id').value;
  const targetClasses = getSelectedTargetClasses('edit-quiz-target-chips-container');
  const targetClass = targetClasses.join(', ');
  const title = document.getElementById('edit-quiz-title').value.trim();
  const type = document.getElementById('edit-quiz-type').value;
  const duration = parseInt(document.getElementById('edit-quiz-duration').value) || 15;
  const passScore = parseInt(document.getElementById('edit-quiz-pass-score').value) || 50;

  // Count pending files to upload
  let totalPendingFiles = 0;
  editQuizQuestionsList.forEach(q => {
    const items = getQuestionAttachmentItems(q);
    items.forEach(item => {
      if (item.file) totalPendingFiles++;
    });
  });

  if (totalPendingFiles > 0 && typeof Swal !== 'undefined') {
    Swal.fire({
      title: 'กำลังอัปโหลดไฟล์แนบ...',
      text: `ระบบกำลังบีบอัดและอัปโหลดไฟล์แนบประกอบโจทย์ (${totalPendingFiles} ไฟล์) ขึ้นระบบ Cloud`,
      allowOutsideClick: false,
      didOpen: () => { Swal.showLoading(); }
    });
  }

  const compiledQuestions = [];

  for (let i = 0; i < editQuizQuestionsList.length; i++) {
    const qTypeEl = document.getElementById(`edit-builder-qtype-${i}`);
    const qType = qTypeEl ? qTypeEl.value : 'choice';
    const qText = document.getElementById(`edit-builder-question-${i}`).value.trim();
    const expText = document.getElementById(`edit-builder-explanation-${i}`) ? document.getElementById(`edit-builder-explanation-${i}`).value.trim() : '';

    const items = getQuestionAttachmentItems(editQuizQuestionsList[i]);
    const finalAttachments = [];
    const finalImageUrls = [];
    let firstPdfUrl = '';

    for (const item of items) {
      let finalUrl = '';
      if (item.file) {
        try {
          finalUrl = await uploadImageFile(item.file);
        } catch (err) {
          console.error("Error uploading question attachment file:", err);
        }
      } else if (item.url && (item.url.startsWith('http') || item.url.startsWith('data:'))) {
        finalUrl = item.url;
      }

      if (finalUrl) {
        const isPdf = item.type === 'pdf' || isPdfUrlOrFile(finalUrl) || (item.name && item.name.toLowerCase().endsWith('.pdf'));
        const attObj = {
          url: finalUrl,
          type: isPdf ? 'pdf' : 'image',
          name: item.name || (isPdf ? 'เอกสาร PDF ประกอบโจทย์' : 'รูปภาพประกอบโจทย์')
        };
        finalAttachments.push(attObj);

        if (isPdf) {
          if (!firstPdfUrl) firstPdfUrl = finalUrl;
        } else {
          finalImageUrls.push(finalUrl);
        }
      }
    }

    const firstImageUrl = finalImageUrls[0] || '';

    if (qType === 'subjective') {
      const sampleAns = document.getElementById(`edit-builder-sample-answer-${i}`) ? document.getElementById(`edit-builder-sample-answer-${i}`).value.trim() : '';
      compiledQuestions.push({
        id: i + 1,
        qType: 'subjective',
        question: qText,
        imageUrl: firstImageUrl,
        imageUrls: finalImageUrls,
        pdfUrl: firstPdfUrl,
        attachments: finalAttachments,
        sampleAnswer: sampleAns,
        explanation: expText || sampleAns,
        points: 1
      });
    } else {
      const correctRadios = document.getElementsByName(`edit-builder-correct-${i}`);
      let selectedCorrectIndex = 0;
      correctRadios.forEach((r, idx) => {
        if (r.checked) selectedCorrectIndex = idx;
      });

      const choiceCount = type === '5' ? 5 : 4;
      const optionsArr = [];
      for (let c = 0; c < choiceCount; c++) {
        const optInput = document.getElementById(`edit-builder-option-${i}-${c}`);
        optionsArr.push(optInput ? optInput.value.trim() : '');
      }

      compiledQuestions.push({
        id: i + 1,
        qType: 'choice',
        question: qText,
        imageUrl: firstImageUrl,
        imageUrls: finalImageUrls,
        pdfUrl: firstPdfUrl,
        attachments: finalAttachments,
        options: optionsArr,
        correctIndex: selectedCorrectIndex,
        explanation: expText,
        points: 1
      });
    }
  }

  const existingQuiz = quizzesData[quizId] || {};
  const currentIsOpen = existingQuiz.isOpen !== undefined ? existingQuiz.isOpen : true;

  updateData(`quizzes/${quizId}`, {
    courseId,
    targetClasses,
    targetClass,
    title,
    type,
    duration,
    passScore,
    questions: compiledQuestions,
    isOpen: currentIsOpen,
    updatedAt: new Date().toISOString()
  }).then(() => {
    closeModal('modal-edit-quiz');
    showPopupSuccess("แก้ไขแบบทดสอบสำเร็จ!", `อัปเดตข้อมูลแบบทดสอบ ${title} เรียบร้อยแล้ว`);
    logActivity(`แก้ไขแบบทดสอบ: ${title}`);
  });
}

function resetQuizFilters() {
  const searchInput = document.getElementById('quiz-search-input');
  const courseFilter = document.getElementById('quiz-course-filter');
  const classFilter = document.getElementById('quiz-class-filter');
  if (searchInput) searchInput.value = '';
  if (courseFilter) courseFilter.value = 'all';
  if (classFilter) classFilter.value = 'all';
  renderQuizzesList();
}

function renderQuizzesList() {
  const container = document.getElementById('quizzes-list-container');
  if (!container) return;

  const searchInput = document.getElementById('quiz-search-input');
  const courseFilter = document.getElementById('quiz-course-filter');
  const classFilter = document.getElementById('quiz-class-filter');

  const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const selectedCourse = courseFilter ? courseFilter.value : 'all';
  const selectedClass = classFilter ? classFilter.value : 'all';

  let quizKeys = Object.keys(quizzesData);
  const isStudent = currentUser && currentUser.role === 'student';
  const studentClass = (currentUser && currentUser.classLevel) ? currentUser.classLevel.trim() : '';

  // Populate course dropdown if needed
  if (courseFilter && courseFilter.options.length <= 1) {
    let courseOpts = `<option value="all">-- ทุกรายวิชา --</option>`;
    Object.keys(coursesData).forEach(cId => {
      const c = coursesData[cId];
      courseOpts += `<option value="${cId}">${c.code || ''} ${c.name || ''}</option>`;
    });
    courseFilter.innerHTML = courseOpts;
  }

  // Populate classroom dropdown if needed
  if (classFilter && classFilter.options.length <= 1) {
    const classSet = new Set();
    Object.values(studentsData).forEach(s => {
      if (s.classLevel && s.classLevel.trim()) classSet.add(s.classLevel.trim());
    });
    const sortedClasses = Array.from(classSet).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));
    let classOpts = `<option value="all">-- ทุกห้องเรียน --</option>`;
    sortedClasses.forEach(cls => {
      classOpts += `<option value="${cls}">ห้อง ${cls}</option>`;
    });
    classFilter.innerHTML = classOpts;
  }

  // Filter for student eligibility
  if (isStudent) {
    quizKeys = quizKeys.filter(quizId => {
      return isStudentEligibleForQuiz(studentClass, quizzesData[quizId]);
    });
  }

  // Course filter
  if (selectedCourse !== 'all') {
    quizKeys = quizKeys.filter(quizId => {
      const q = quizzesData[quizId];
      return q.courseId === selectedCourse;
    });
  }

  // Classroom filter
  if (selectedClass !== 'all') {
    quizKeys = quizKeys.filter(quizId => {
      const q = quizzesData[quizId];
      const targets = q.targetClasses || (q.targetClass ? q.targetClass.split(',').map(s => s.trim()) : ['all']);
      return targets.includes('all') || targets.includes(selectedClass);
    });
  }

  // Search filter
  if (searchQuery) {
    quizKeys = quizKeys.filter(quizId => {
      const q = quizzesData[quizId];
      const course = coursesData[q.courseId] || { name: '', code: '' };
      return (q.title || '').toLowerCase().includes(searchQuery) ||
             (course.name || '').toLowerCase().includes(searchQuery) ||
             (course.code || '').toLowerCase().includes(searchQuery);
    });
  }

  if (quizKeys.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:48px 20px; background:#f8fafc; border:2px dashed #cbd5e1; border-radius:18px; margin:10px 0;">
        <div style="width:64px; height:64px; border-radius:50%; background:#fdf2f8; color:#db2777; display:flex; align-items:center; justify-content:center; font-size:1.8rem; margin:0 auto 16px;">
          <i class="fa-solid fa-file-circle-question"></i>
        </div>
        <h4 style="font-size:1.2rem; font-weight:800; color:#0f172a; margin-bottom:6px;">${searchQuery ? 'ไม่พบแบบทดสอบที่ค้นหา' : (isStudent ? 'ยังไม่มีแบบทดสอบสำหรับห้องเรียนของคุณ' : 'ยังไม่มีแบบทดสอบในระบบ')}</h4>
        <p style="color:#64748b; font-size:0.9rem; margin-bottom:18px;">${searchQuery ? `ไม่พบข้อมูลที่ตรงกับคำค้นหา "${searchQuery}"` : (isStudent ? 'เมื่อคุณครูเปิดระบบแบบทดสอบ จะปรากฏที่นี่โดยอัตโนมัติ' : 'คุณครูสามารถสร้างแบบทดสอบออนไลน์ ปรนัย 4-5 ตัวเลือก ได้ทันที')}</p>
        ${(currentUser && currentUser.role !== 'student' && !searchQuery) ? `
          <button class="btn btn-primary" onclick="openCreateQuizModal()" style="border-radius:10px; font-weight:700;">
            <i class="fa-solid fa-square-plus"></i> สร้างแบบทดสอบแรก
          </button>
        ` : ''}
      </div>
    `;
    return;
  }

  const quizThemes = [
    { cls: 'quiz-theme-violet', accent: '#7c3aed', icon: 'fa-solid fa-graduation-cap' },
    { cls: 'quiz-theme-rose', accent: '#e11d48', icon: 'fa-solid fa-award' },
    { cls: 'quiz-theme-blue', accent: '#2563eb', icon: 'fa-solid fa-brain' },
    { cls: 'quiz-theme-emerald', accent: '#059669', icon: 'fa-solid fa-lightbulb' },
    { cls: 'quiz-theme-amber', accent: '#d97706', icon: 'fa-solid fa-fire' }
  ];

  let html = `<div class="quiz-grid-modern">`;
  quizKeys.forEach((quizId, index) => {
    const q = quizzesData[quizId];
    const theme = quizThemes[index % quizThemes.length];
    const course = coursesData[q.courseId] || { name: 'วิชาทั่วไป', code: '-' };
    const qCount = q.questions ? q.questions.length : 0;
    let choiceType = '4 ตัวเลือก';
    if (q.type === 'subjective') choiceType = 'อัตนัย (พิมพ์ตอบ)';
    else if (q.type === 'mixed') choiceType = 'ผสม (ปรนัย+อัตนัย)';
    else if (q.type === '5') choiceType = '5 ตัวเลือก';
    else if (q.type === '4') choiceType = '4 ตัวเลือก';
    const targets = q.targetClasses || (q.targetClass ? q.targetClass.split(',').map(s => s.trim()) : ['all']);
    const isTargetAll = targets.includes('all') || targets.length === 0;
    const targetLabel = isTargetAll ? 'ทุกห้องเรียน' : 'ห้อง ' + targets.join(', ');
    const isOpen = q.isOpen !== false;

    // Student Quiz attempt check
    const studentResult = (quizResultsData[quizId] && currentUser && currentUser.studentId) 
      ? quizResultsData[quizId][currentUser.studentId]
      : null;

    const completedCount = quizResultsData[quizId] ? Object.keys(quizResultsData[quizId]).length : 0;

    html += `
      <div class="quiz-card-modern ${!isOpen ? 'quiz-card-closed' : ''}">
        <!-- Vibrant Hero Banner -->
        <div class="quiz-hero-banner ${theme.cls}" style="${!isOpen ? 'filter: saturate(0.85);' : ''}">
          <div class="quiz-meta-pills">
            <span class="quiz-pill-course">
              <i class="${theme.icon}"></i> ${course.name}
            </span>
            <span class="quiz-pill-target">
              <i class="${isTargetAll ? 'fa-solid fa-globe' : 'fa-solid fa-chalkboard'}"></i> ${targetLabel}
            </span>
            <span class="quiz-pill-course" style="font-size:0.75rem; background:rgba(0,0,0,0.2);">
              <i class="fa-solid fa-check-to-slot"></i> ${choiceType}
            </span>
            <span class="quiz-pill-course" style="font-size:0.75rem; font-weight:800; background:${isOpen ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.55)'}; border-color:${isOpen ? '#6ee7b7' : '#fca5a5'};">
              <i class="${isOpen ? 'fa-solid fa-circle-check' : 'fa-solid fa-lock'}"></i> ${isOpen ? 'เปิดสอบ' : 'ปิดสอบ'}
            </span>
          </div>

          <h4 class="quiz-title-text">${q.title}</h4>
          ${q.createdBy ? `
            <div class="quiz-creator-info">
              <i class="fa-solid fa-user-pen"></i> ครูผู้สร้าง: <span style="font-weight:700;">${q.createdBy}</span>
            </div>
          ` : ''}
        </div>

        <!-- Quiz Body & Stats Grid -->
        <div class="quiz-card-body">
          <div class="quiz-stats-grid">
            <div class="quiz-stat-pill">
              <span class="quiz-stat-label">จำนวนข้อ</span>
              <span class="quiz-stat-val" style="color:${theme.accent};">
                <i class="fa-solid fa-list-ol"></i> ${qCount} ข้อ
              </span>
            </div>
            <div class="quiz-stat-pill">
              <span class="quiz-stat-label">เวลาสอบ</span>
              <span class="quiz-stat-val" style="color:#d97706;">
                <i class="fa-solid fa-clock"></i> ${q.duration} นาที
              </span>
            </div>
            <div class="quiz-stat-pill">
              <span class="quiz-stat-label">เกณฑ์ผ่าน</span>
              <span class="quiz-stat-val" style="color:#059669;">
                <i class="fa-solid fa-bullseye"></i> ${q.passScore}%
              </span>
            </div>
          </div>

          <!-- Footer & Action Buttons -->
          <div class="quiz-card-footer">
            ${(currentUser && currentUser.role === 'student') ? `
              ${studentResult ? `
                ${(studentResult.isGraded === false || studentResult.status === 'pending') ? `
                  <div class="quiz-result-ribbon" style="background:#fffbeb; border-color:#fde68a;">
                    <div>
                      <div style="font-weight:800; font-size:0.92rem; color:#d97706;">
                        <i class="fa-solid fa-hourglass-half"></i> ส่งแล้ว (รอครูตรวจให้คะแนน)
                      </div>
                      <div style="font-size:0.8rem; color:#64748b; font-weight:700;">
                        ส่งเมื่อ: ${studentResult.completedAt || studentResult.submittedAt || '-'}
                      </div>
                    </div>
                    <button class="btn btn-sm btn-outline-primary" onclick="viewQuizResultModal('${quizId}', '${currentUser.studentId}')" style="border-radius:10px; font-weight:700; padding:6px 12px;">
                      <i class="fa-solid fa-file-lines"></i> ดูกระดาษคำตอบ
                    </button>
                  </div>
                ` : `
                  <div class="quiz-result-ribbon ${studentResult.passed ? 'quiz-result-passed' : 'quiz-result-failed'}">
                    <div>
                      <div style="font-weight:800; font-size:0.92rem; color:${studentResult.passed ? '#059669' : '#e11d48'};">
                        <i class="${studentResult.passed ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark'}"></i>
                        ${studentResult.passed ? 'สอบผ่านเกณฑ์' : 'ไม่ผ่านเกณฑ์'}
                      </div>
                      <div style="font-size:0.8rem; color:#475569; font-weight:700;">
                        ได้ ${studentResult.score}/${studentResult.totalScore} คะแนน (${studentResult.percentage}%)
                      </div>
                    </div>
                    <button class="btn btn-sm btn-outline-primary" onclick="viewQuizResultModal('${quizId}', '${currentUser.studentId}')" style="border-radius:10px; font-weight:700; padding:6px 12px;">
                      <i class="fa-solid fa-chart-simple"></i> ดูผลและเฉลย
                    </button>
                  </div>
                `}
              ` : `
                ${isOpen ? `
                  <button class="quiz-btn-start" onclick="startQuizRunner('${quizId}')">
                    <i class="fa-solid fa-circle-play"></i> เริ่มทำข้อสอบทันที
                  </button>
                ` : `
                  <div style="background:#fff1f2; border:1.5px dashed #fecdd3; border-radius:12px; padding:10px 14px; text-align:center; width:100%; color:#e11d48; font-weight:700; font-size:0.88rem;">
                    <i class="fa-solid fa-lock" style="margin-right:4px;"></i> ปิดรับการทำแบบทดสอบแล้ว
                  </div>
                `}
              `}
            ` : `
              <span class="badge badge-purple" style="font-size:0.84rem; font-weight:700; padding:6px 12px; border-radius:10px; cursor:pointer;" onclick="openQuizScoresModal('${quizId}')" title="คลิกเพื่อดูคะแนนนักเรียน">
                <i class="fa-solid fa-user-check"></i> ทำแล้ว ${completedCount} คน
              </span>
              <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
                <button class="btn btn-sm btn-primary" onclick="openQuizScoresModal('${quizId}')" style="border-radius:10px; font-weight:700; padding:7px 12px; box-shadow:0 2px 8px rgba(37,99,235,0.25);" title="ดูรายงานคะแนนสอบนักเรียนทุกคน">
                  <i class="fa-solid fa-square-poll-vertical"></i> ดูคะแนน
                </button>
                ${isOpen ? `
                  <button class="btn btn-sm btn-outline-danger" onclick="toggleQuizStatus('${quizId}', false)" title="คลิกเพื่อปิดรับการทำแบบทดสอบ" style="border-radius:10px; font-weight:700; padding:7px 11px;">
                    <i class="fa-solid fa-lock"></i> ปิดสอบ
                  </button>
                ` : `
                  <button class="btn btn-sm btn-success" onclick="toggleQuizStatus('${quizId}', true)" title="คลิกเพื่อเปิดรับการทำแบบทดสอบ" style="border-radius:10px; font-weight:700; padding:7px 11px; box-shadow:0 2px 8px rgba(16,185,129,0.3);">
                    <i class="fa-solid fa-lock-open"></i> เปิดสอบ
                  </button>
                `}
                <button class="btn btn-sm btn-outline-primary" onclick="openEditQuizModal('${quizId}')" style="border-radius:10px; padding:7px 10px;" title="แก้ไขแบบทดสอบ">
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteQuiz('${quizId}')" style="border-radius:10px; padding:7px 10px;" title="ลบแบบทดสอบ">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  });
  html += `</div>`;
  container.innerHTML = html;
}

function toggleQuizStatus(quizId, newStatus) {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์เปิด/ปิดแบบทดสอบ");
    return;
  }

  const quiz = quizzesData[quizId];
  const title = quiz ? quiz.title : 'แบบทดสอบ';
  const actionText = newStatus ? 'เปิดรับการทำแบบทดสอบ' : 'ปิดรับการทำแบบทดสอบ';

  showPopupConfirm(
    `ยืนยัน${actionText}`,
    `คุณต้องการ ${actionText} "${title}" ใช่หรือไม่?`,
    actionText,
    newStatus ? 'info' : 'warning'
  ).then((confirmed) => {
    if (confirmed) {
      updateData(`quizzes/${quizId}`, {
        isOpen: newStatus,
        updatedAt: new Date().toISOString()
      }).then(() => {
        if (quizzesData[quizId]) {
          quizzesData[quizId].isOpen = newStatus;
        }
        showPopupSuccess(
          `${actionText}สำเร็จ!`,
          `แบบทดสอบ "${title}" ${newStatus ? 'เปิดให้นักเรียนเข้าทำข้อสอบได้แล้ว' : 'ปิดรับการทำข้อสอบเรียบร้อยแล้ว'}`
        );
        logActivity(`${actionText}: ${title}`);
        renderQuizzesList();
        renderDashboardQuizSummary();
      });
    }
  });
}

function deleteQuiz(quizId) {
  showPopupConfirm("ยืนยันลบแบบทดสอบ", "คุณต้องการลบแบบทดสอบนี้ใช่หรือไม่?", "ลบข้อสอบ", "warning").then((confirmed) => {
    if (confirmed) {
      deleteData(`quizzes/${quizId}`);
      showPopupSuccess("ลบแบบทดสอบสำเร็จ", "ลบแบบทดสอบออกจากระบบเรียบร้อยแล้ว");
      logActivity(`ลบแบบทดสอบ`);
    }
  });
}

// Helper: Render Question Attachments HTML in Exam Runner (Single / Multiple Images & PDF Documents)
function renderExamQuestionImagesHtml(q, qNum) {
  return renderExamQuestionAttachmentsHtml(q, qNum);
}

function renderExamQuestionAttachmentsHtml(q, qNum) {
  const items = getQuestionAttachmentItems(q);
  if (!items || items.length === 0) return '';

  const pdfItems = items.filter(it => it.type === 'pdf' || isPdfUrlOrFile(it.url) || (it.name && it.name.toLowerCase().endsWith('.pdf')));
  const imgItems = items.filter(it => !(it.type === 'pdf' || isPdfUrlOrFile(it.url) || (it.name && it.name.toLowerCase().endsWith('.pdf'))));

  let html = '';

  // 1. Render PDF Document Cards if any
  if (pdfItems.length > 0) {
    html += `
      <div class="exam-q-pdf-attachments-list">
        ${pdfItems.map((pdf, pIdx) => {
          const title = pdf.name || (pdfItems.length > 1 ? `เอกสาร PDF ประกอบโจทย์ชุดที่ ${pIdx + 1}` : 'เอกสาร PDF ประกอบโจทย์');
          const safeTitle = title.replace(/'/g, "\\'");
          return `
            <div class="exam-q-pdf-action-card" onclick="showPDFPreviewModal('${pdf.url}', '${safeTitle}')">
              <div class="exam-q-pdf-action-icon">
                <i class="fa-solid fa-file-pdf"></i>
              </div>
              <div class="exam-q-pdf-action-info">
                <div class="exam-q-pdf-action-title">
                  <i class="fa-solid fa-paperclip"></i> ${title}
                </div>
                <div class="exam-q-pdf-action-sub">
                  คลิกเพื่อเปิดอ่านเอกสาร PDF เต็มหน้าจอ (ซูม/เลื่อนหน้าได้)
                </div>
              </div>
              <button type="button" class="btn btn-sm btn-exam-pdf-open" onclick="event.stopPropagation(); showPDFPreviewModal('${pdf.url}', '${safeTitle}')">
                <i class="fa-solid fa-book-open"></i> เปิดอ่าน PDF
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 2. Render Images (Single or Multi-Grid) if any
  if (imgItems.length === 1) {
    const singleUrl = imgItems[0].url;
    html += `
      <div class="exam-q-image-container">
        <div class="exam-q-single-image-wrap">
          <img src="${singleUrl}" class="exam-q-image" alt="รูปประกอบโจทย์ข้อที่ ${qNum}" onclick="showPDFPreviewModal('${singleUrl}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qNum}')" title="คลิกเพื่อดูภาพขนาดใหญ่">
        </div>
        <div class="exam-q-image-hint" onclick="showPDFPreviewModal('${singleUrl}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qNum}')">
          <i class="fa-solid fa-magnifying-glass-plus"></i> คลิกที่รูปเพื่อขยายภาพขนาดใหญ่
        </div>
      </div>
    `;
  } else if (imgItems.length > 1) {
    html += `
      <div class="exam-q-multi-images-container">
        <div class="exam-q-images-grid" style="--img-count: ${imgItems.length};">
          ${imgItems.map((item, uIdx) => `
            <div class="exam-q-grid-item" onclick="showPDFPreviewModal('${item.url}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qNum} (รูปที่ ${uIdx + 1}/${imgItems.length})')">
              <img src="${item.url}" class="exam-q-grid-img" alt="รูปที่ ${uIdx + 1}" title="คลิกเพื่อดูรูปที่ ${uIdx + 1} ขนาดใหญ่">
              <span class="exam-q-img-index-tag"><i class="fa-solid fa-image"></i> รูปที่ ${uIdx + 1}/${imgItems.length}</span>
              <div class="exam-q-grid-overlay">
                <i class="fa-solid fa-magnifying-glass-plus"></i> ขยาย
              </div>
            </div>
          `).join('')}
        </div>
        <div class="exam-q-image-hint" style="margin-top:6px;">
          <i class="fa-solid fa-magnifying-glass-plus"></i> มีรูปภาพแนบในโจทย์ ${imgItems.length} รูป (คลิกที่รูปเพื่อเปิดดูภาพขนาดใหญ่)
        </div>
      </div>
    `;
  }

  return html;
}

// Helper: Render Question Attachments HTML in Quiz Review Modal
function renderReviewQuestionImagesHtml(q, qNum) {
  return renderReviewQuestionAttachmentsHtml(q, qNum);
}

function renderReviewQuestionAttachmentsHtml(q, qNum) {
  const items = getQuestionAttachmentItems(q);
  if (!items || items.length === 0) return '';

  const pdfItems = items.filter(it => it.type === 'pdf' || isPdfUrlOrFile(it.url) || (it.name && it.name.toLowerCase().endsWith('.pdf')));
  const imgItems = items.filter(it => !(it.type === 'pdf' || isPdfUrlOrFile(it.url) || (it.name && it.name.toLowerCase().endsWith('.pdf'))));

  let html = '';

  // 1. Render PDF Review Cards if any
  if (pdfItems.length > 0) {
    html += `
      <div style="display:flex; flex-direction:column; gap:6px; margin:8px 0;">
        ${pdfItems.map((pdf, pIdx) => {
          const title = pdf.name || (pdfItems.length > 1 ? `เอกสาร PDF ประกอบโจทย์ชุดที่ ${pIdx + 1}` : 'เอกสาร PDF ประกอบโจทย์');
          const safeTitle = title.replace(/'/g, "\\'");
          return `
            <div class="review-q-pdf-card" onclick="showPDFPreviewModal('${pdf.url}', '${safeTitle}')">
              <div style="display:flex; align-items:center; gap:8px; min-width:0; overflow:hidden;">
                <i class="fa-solid fa-file-pdf" style="font-size:1.2rem; color:#ef4444; flex-shrink:0;"></i>
                <span style="font-weight:700; font-size:0.85rem; color:#1e293b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${title}</span>
              </div>
              <button type="button" class="btn btn-sm btn-outline-danger" style="border-radius:6px; font-weight:700; font-size:0.75rem; padding:3px 8px; flex-shrink:0;">
                <i class="fa-solid fa-book-open"></i> เปิดดู PDF
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 2. Render Images in Review
  if (imgItems.length === 1) {
    html += `
      <div class="review-q-image-box">
        <img src="${imgItems[0].url}" class="review-q-img" alt="รูปประกอบโจทย์ข้อที่ ${qNum}" onclick="showPDFPreviewModal('${imgItems[0].url}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qNum}')" title="คลิกเพื่อดูภาพขยาย">
        <div style="font-size:0.75rem; color:#64748b; margin-top:3px; cursor:pointer;" onclick="showPDFPreviewModal('${imgItems[0].url}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qNum}')">
          <i class="fa-solid fa-magnifying-glass-plus"></i> คลิกที่รูปเพื่อดูภาพขนาดใหญ่
        </div>
      </div>
    `;
  } else if (imgItems.length > 1) {
    html += `
      <div class="review-q-multi-images-box">
        <div class="review-q-images-grid">
          ${imgItems.map((item, uIdx) => `
            <div class="review-q-grid-item" onclick="showPDFPreviewModal('${item.url}', 'รูปภาพประกอบโจทย์ ข้อที่ ${qNum} (รูปที่ ${uIdx + 1}/${imgItems.length})')">
              <img src="${item.url}" class="review-q-grid-img" alt="รูปที่ ${uIdx + 1}" title="คลิกเพื่อดูรูปที่ ${uIdx + 1} ขนาดใหญ่">
              <span class="review-q-img-index-tag">รูปที่ ${uIdx + 1}/${imgItems.length}</span>
            </div>
          `).join('')}
        </div>
        <div style="font-size:0.75rem; color:#64748b; margin-top:4px;">
          <i class="fa-solid fa-images"></i> รูปภาพประกอบ ${imgItems.length} รูป (คลิกที่รูปเพื่อเปิดดูภาพขนาดใหญ่)
        </div>
      </div>
    `;
  }

  return html;
}

// Start Quiz Runner (Official Academic Examination Engine)
function startQuizRunner(quizId) {
  const quiz = quizzesData[quizId];
  if (!quiz || !quiz.questions) return;

  if (quiz.isOpen === false && currentUser && currentUser.role === 'student') {
    showPopupWarning("แบบทดสอบปิดแล้ว", "คุณครูปิดรับการทำแบบทดสอบชุดนี้แล้ว ไม่สามารถเริ่มทำข้อสอบได้");
    return;
  }

  activeQuizData = { ...quiz, id: quizId };
  quizRemainingSeconds = quiz.duration * 60;

  const course = coursesData[quiz.courseId] || { name: 'วิชาทั่วไป', code: '-' };

  // Set Header Information
  document.getElementById('runner-quiz-title').innerText = quiz.title;
  document.getElementById('runner-course-name').innerHTML = `<i class="fa-solid fa-barcode"></i> ${course.code || '-'} ${course.name}`;
  
  const studentInfoEl = document.getElementById('runner-student-info');
  if (studentInfoEl && currentUser) {
    studentInfoEl.innerHTML = `
      <span style="display:inline-flex; align-items:center; gap:6px; min-width:0; overflow:hidden; text-overflow:ellipsis;">
        <i class="fa-solid fa-user-graduate" style="color:#60a5fa; flex-shrink:0;"></i> 
        <strong style="color:#ffffff; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${currentUser.name}</strong>
      </span>
      <span style="display:inline-flex; align-items:center; gap:6px; flex-shrink:0; font-size:0.76rem;">
        <span style="background:rgba(253,224,71,0.18); color:#fde047; padding:2px 6px; border-radius:6px; font-weight:700;">ห้อง ${currentUser.classLevel || '-'}</span>
        <span style="background:rgba(147,197,253,0.18); color:#93c5fd; padding:2px 6px; border-radius:6px; font-family:monospace; font-weight:700;">${currentUser.studentId || '-'}</span>
      </span>
    `;
  }

  // Set Progress Tracker
  const totalCount = quiz.questions.length;
  document.getElementById('exam-total-count').innerText = totalCount;
  document.getElementById('exam-answered-count').innerText = '0';
  document.getElementById('exam-progress-percent').innerText = '0%';
  document.getElementById('exam-progress-fill').style.width = '0%';

  // Render questions
  const container = document.getElementById('quiz-runner-body');
  let html = '';
  
  const choiceLabels = ['ก', 'ข', 'ค', 'ง', 'จ'];

  quiz.questions.forEach((q, idx) => {
    const isSubjective = q.qType === 'subjective' || (quiz.type === 'subjective' && q.qType !== 'choice');
    const imageHtml = renderExamQuestionImagesHtml(q, idx + 1);

    if (isSubjective) {
      html += `
        <div class="exam-question-card-modern" id="exam-q-box-${idx}">
          <div class="exam-q-header">
            <div class="exam-q-meta-row">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="exam-q-num-badge">ข้อที่ ${idx + 1}</span>
                <span class="exam-q-type-pill exam-q-type-subjective"><i class="fa-solid fa-pen-nib"></i> อัตนัย (พิมพ์ตอบ)</span>
              </div>
              <span class="badge badge-purple" style="font-weight:700; font-size:0.8rem;"><i class="fa-solid fa-star"></i> ${q.points || 1} คะแนน</span>
            </div>
            <h4 class="exam-q-title">${q.question}</h4>
            ${imageHtml}
          </div>
          <div class="exam-subjective-box">
            <label class="exam-subjective-label">
              <span style="display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <i class="fa-solid fa-keyboard" style="color:var(--primary);"></i> 
                <span>พิมพ์คำตอบของคุณ:</span>
                <span class="badge" style="background:#fef2f2; color:#dc2626; border:1px solid #fecaca; font-size:0.72rem; font-weight:700; padding:2px 8px; border-radius:6px;">
                  <i class="fa-solid fa-ban"></i> ไม่อนุญาตให้คัดลอก/วาง (พิมพ์เองเท่านั้น)
                </span>
              </span>
              <span style="font-size:0.78rem; color:#64748b;" id="sub-char-cnt-${idx}">0 ตัวอักษร</span>
            </label>
            <textarea id="quiz-subjective-ans-${idx}" class="exam-subjective-textarea" rows="4" 
              placeholder="พิมพ์คำตอบของคุณที่นี่ (ไม่อนุญาตให้คัดลอกหรือวางข้อความ กรุณาพิมพ์ตอบด้วยตนเอง)..." 
              oninput="onSubjectiveAnswerInput(${idx}, this)"
              onpaste="return handleSubjectivePastePrevent(event)"
              ondrop="return handleSubjectivePastePrevent(event)"
              onkeydown="handleSubjectiveKeyDown(event)"
              oncontextmenu="return handleSubjectiveContextMenu(event)"></textarea>
          </div>
        </div>
      `;
    } else {
      const qOptions = q.options || [];
      html += `
        <div class="exam-question-card-modern" id="exam-q-box-${idx}">
          <div class="exam-q-header">
            <div class="exam-q-meta-row">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="exam-q-num-badge">ข้อที่ ${idx + 1}</span>
                <span class="exam-q-type-pill exam-q-type-choice"><i class="fa-solid fa-list-check"></i> ปรนัย (เลือกตอบ)</span>
              </div>
              <span class="badge badge-purple" style="font-weight:700; font-size:0.8rem;"><i class="fa-solid fa-star"></i> ${q.points || 1} คะแนน</span>
            </div>
            <h4 class="exam-q-title">${q.question}</h4>
            ${imageHtml}
          </div>
          <div class="exam-options-grid">
      `;

      qOptions.forEach((opt, oIdx) => {
        html += `
          <div class="exam-choice-card" onclick="selectExamChoiceRadio(this, ${idx}, ${oIdx})">
            <input type="radio" name="quiz-ans-${idx}" value="${oIdx}" style="display:none;">
            <span class="choice-letter-badge">${choiceLabels[oIdx] || (oIdx + 1)}</span>
            <span class="choice-text">${opt}</span>
            <i class="fa-solid fa-circle-check choice-check-icon"></i>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    }
  });

  container.innerHTML = html;

  // Start Countdown Timer
  clearInterval(activeQuizTimerInterval);
  updateTimerDisplay();
  
  activeQuizTimerInterval = setInterval(() => {
    quizRemainingSeconds--;
    updateTimerDisplay();

    if (quizRemainingSeconds <= 0) {
      clearInterval(activeQuizTimerInterval);
      showPopupWarning("หมดเวลาทำข้อสอบ", "หมดเวลาการทำแบบทดสอบ! ระบบกำลังส่งและประมวลผลคำตอบอัตโนมัติ...");
      submitQuizAnswers(false);
    }
  }, 1000);

  openModal('modal-take-quiz');
}

function calculateExamProgress() {
  if (!activeQuizData || !activeQuizData.questions) return;
  let answered = 0;
  activeQuizData.questions.forEach((q, i) => {
    const isSubjective = q.qType === 'subjective' || (activeQuizData.type === 'subjective' && q.qType !== 'choice');
    if (isSubjective) {
      const ta = document.getElementById(`quiz-subjective-ans-${i}`);
      if (ta && ta.value.trim().length > 0) answered++;
    } else {
      const radios = document.getElementsByName(`quiz-ans-${i}`);
      const isAns = Array.from(radios).some(r => r.checked);
      if (isAns) answered++;
    }
  });

  const total = activeQuizData.questions.length;
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
  const answeredCountEl = document.getElementById('exam-answered-count');
  const progressPctEl = document.getElementById('exam-progress-percent');
  const progressFillEl = document.getElementById('exam-progress-fill');

  if (answeredCountEl) answeredCountEl.innerText = answered;
  if (progressPctEl) progressPctEl.innerText = `${pct}%`;
  if (progressFillEl) progressFillEl.style.width = `${pct}%`;
}

function onSubjectiveAnswerInput(idx, textareaEl) {
  const cntEl = document.getElementById(`sub-char-cnt-${idx}`);
  if (cntEl) {
    cntEl.innerText = `${textareaEl.value.length} ตัวอักษร`;
  }
  calculateExamProgress();
}

function handleSubjectivePastePrevent(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (typeof Swal !== 'undefined') {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3500,
      timerProgressBar: true
    });
    Toast.fire({
      icon: 'warning',
      title: 'ไม่อนุญาตให้วางข้อความ (Paste)',
      text: 'ข้อสอบอัตนัยนี้กำหนดให้นักเรียนพิมพ์ตอบด้วยตนเองเท่านั้น'
    });
  }
  return false;
}

function handleSubjectiveKeyDown(e) {
  // Block Ctrl+V, Cmd+V, Shift+Insert
  if ((e.ctrlKey || e.metaKey) && (e.key === 'v' || e.key === 'V' || e.keyCode === 86)) {
    return handleSubjectivePastePrevent(e);
  }
  if (e.shiftKey && (e.key === 'Insert' || e.keyCode === 45)) {
    return handleSubjectivePastePrevent(e);
  }
}

function handleSubjectiveContextMenu(e) {
  if (e) {
    e.preventDefault();
  }
  return handleSubjectivePastePrevent(e);
}

function selectExamChoiceRadio(cardEl, qIdx, oIdx) {
  const container = cardEl.closest('.exam-options-grid');
  if (!container) return;

  // Deselect other options in this question
  container.querySelectorAll('.exam-choice-card').forEach(card => {
    card.classList.remove('selected');
    const inp = card.querySelector('input[type="radio"]');
    if (inp) inp.checked = false;
  });

  // Select clicked card
  cardEl.classList.add('selected');
  const radio = cardEl.querySelector('input[type="radio"]');
  if (radio) radio.checked = true;

  calculateExamProgress();
}

// Backward compatibility helper
function selectChoiceRadio(labelEl) {
  selectExamChoiceRadio(labelEl);
}

function updateTimerDisplay() {
  const minutes = Math.floor(quizRemainingSeconds / 60);
  const seconds = quizRemainingSeconds % 60;
  const str = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const display = document.getElementById('quiz-countdown-display');
  const timerCard = document.getElementById('exam-timer-card');

  if (display) display.innerText = str;

  if (timerCard) {
    if (quizRemainingSeconds <= 60) {
      timerCard.classList.add('urgent');
    } else {
      timerCard.classList.remove('urgent');
    }
  }
}

function confirmCancelQuiz() {
  showPopupConfirm("ยืนยันยกเลิกการสอบ", "หากยกเลิกตอนนี้ คำตอบของคุณจะไม่ถูกบันทึกและระบบจะถือว่ายังไม่ได้ส่งกระดาษคำตอบ ยืนยันยกเลิกหรือไม่?", "ยืนยันยกเลิก", "warning").then((confirmed) => {
    if (confirmed) {
      clearInterval(activeQuizTimerInterval);
      closeModal('modal-take-quiz');
    }
  });
}

function submitQuizAnswers(isManual) {
  clearInterval(activeQuizTimerInterval);

  if (!activeQuizData) return;

  const questions = activeQuizData.questions || [];
  let earnedScore = 0;
  let hasSubjective = false;
  const userAnswersArr = [];
  const questionScoresArr = [];
  const questionCommentsArr = [];

  questions.forEach((q, idx) => {
    const isSubjective = q.qType === 'subjective' || (activeQuizData.type === 'subjective' && q.qType !== 'choice');

    if (isSubjective) {
      hasSubjective = true;
      const ta = document.getElementById(`quiz-subjective-ans-${idx}`);
      const typedText = ta ? ta.value.trim() : '';
      userAnswersArr.push(typedText);
      // For subjective questions, score is left for teacher grading (0 initially)
      questionScoresArr.push(0);
      questionCommentsArr.push('');
    } else {
      const radios = document.getElementsByName(`quiz-ans-${idx}`);
      let selectedVal = -1;
      radios.forEach(r => {
        if (r.checked) selectedVal = parseInt(r.value);
      });

      userAnswersArr.push(selectedVal);
      const isCorrect = (selectedVal === q.correctIndex);
      const pts = isCorrect ? (q.points || 1) : 0;
      questionScoresArr.push(pts);
      questionCommentsArr.push('');
      earnedScore += pts;
    }
  });

  const totalScore = questions.reduce((acc, q) => acc + (q.points || 1), 0) || questions.length;
  const isGraded = !hasSubjective;
  const percentage = (isGraded && totalScore > 0) ? Math.round((earnedScore / totalScore) * 100) : 0;
  const passed = isGraded ? (percentage >= activeQuizData.passScore) : false;
  const status = isGraded ? 'graded' : 'pending';

  // Save non-colliding path: quiz_results/{quizId}/{studentId}
  const resultPath = `quiz_results/${activeQuizData.id}/${currentUser.studentId}`;
  
  saveData(resultPath, {
    studentId: currentUser.studentId,
    studentName: currentUser.name,
    classLevel: currentUser.classLevel || '',
    score: earnedScore,
    totalScore: totalScore,
    percentage: percentage,
    passed: passed,
    isGraded: isGraded,
    status: status,
    userAnswers: userAnswersArr,
    questionScores: questionScoresArr,
    questionComments: questionCommentsArr,
    teacherFeedback: '',
    submittedAt: new Date().toLocaleString('th-TH'),
    completedAt: new Date().toLocaleString('th-TH')
  }).then(() => {
    closeModal('modal-take-quiz');
    if (hasSubjective) {
      showPopupSuccess(
        "ส่งแบบทดสอบเรียบร้อยแล้ว", 
        "ระบบได้บันทึกกระดาษคำตอบของคุณแล้ว ขณะนี้อยู่ระหว่าง 'รอครูผู้สอนตรวจให้คะแนน' เมื่อคุณครูตรวจเสร็จจะสามารถดูผลคะแนนได้ทันที"
      );
    }
    viewQuizResultModal(activeQuizData.id, currentUser.studentId);
    logActivity(`นักเรียน ${currentUser.name} ส่งแบบทดสอบ ${activeQuizData.title} ${hasSubjective ? '(รอครูตรวจให้คะแนน)' : `ได้ ${earnedScore}/${totalScore} คะแนน`}`);
  });
}

// View Quiz Result Modal (Official Score Report & Full Review)
function viewQuizResultModal(quizId, studentId) {
  const quiz = quizzesData[quizId];
  const res = (quizResultsData[quizId] && quizResultsData[quizId][studentId]) 
    ? quizResultsData[quizId][studentId]
    : null;

  if (!quiz || !res) return;

  const isPending = (res.isGraded === false || res.status === 'pending');
  const badgeContainer = document.getElementById('res-status-badge');

  if (isPending) {
    document.getElementById('res-score-display').innerText = `รอตรวจ / ${res.totalScore}`;
    badgeContainer.innerHTML = `<span class="badge badge-amber" style="font-size:0.95rem; font-weight:800; padding:6px 18px; border-radius:10px;"><i class="fa-solid fa-hourglass-half"></i> ส่งแล้ว (รอครูผู้สอนตรวจให้คะแนน)</span>`;
  } else {
    document.getElementById('res-score-display').innerText = `${res.score} / ${res.totalScore}`;
    badgeContainer.innerHTML = res.passed 
      ? `<span class="badge badge-green" style="font-size:0.95rem; font-weight:800; padding:6px 18px; border-radius:10px;"><i class="fa-solid fa-circle-check"></i> ผ่านการทดสอบ (${res.percentage}%)</span>`
      : `<span class="badge badge-red" style="font-size:0.95rem; font-weight:800; padding:6px 18px; border-radius:10px;"><i class="fa-solid fa-circle-xmark"></i> ไม่ผ่านเกณฑ์ (${res.percentage}%)</span>`;
  }

  // Render Stats Summary
  const statsContainer = document.getElementById('res-stats-summary');
  if (statsContainer) {
    if (isPending) {
      statsContainer.innerHTML = `
        <div class="exam-stat-card">
          <div class="val" style="color:#d97706;"><i class="fa-solid fa-hourglass-half"></i></div>
          <div class="lbl">สถานะ</div>
        </div>
        <div class="exam-stat-card">
          <div class="val" style="color:#2563eb;">รอตรวจ / ${res.totalScore}</div>
          <div class="lbl">คะแนนเต็ม</div>
        </div>
        <div class="exam-stat-card">
          <div class="val" style="color:#475569;">${quiz.passScore}%</div>
          <div class="lbl">เกณฑ์ผ่าน</div>
        </div>
      `;
    } else {
      statsContainer.innerHTML = `
        <div class="exam-stat-card">
          <div class="val" style="color:${res.passed ? '#059669' : '#dc2626'};">${res.percentage}%</div>
          <div class="lbl">ร้อยละที่ได้</div>
        </div>
        <div class="exam-stat-card">
          <div class="val" style="color:#2563eb;">${res.score}/${res.totalScore}</div>
          <div class="lbl">คะแนนที่ได้</div>
        </div>
        <div class="exam-stat-card">
          <div class="val" style="color:#d97706;">${quiz.passScore}%</div>
          <div class="lbl">เกณฑ์ผ่าน</div>
        </div>
      `;
    }
  }

  // Render Question-by-Question Detailed Review
  const reviewContainer = document.getElementById('res-questions-review-container');
  if (reviewContainer && quiz.questions) {
    const choiceLabels = ['ก', 'ข', 'ค', 'ง', 'จ'];
    let reviewHtml = '';

    // Overall Teacher Feedback if present
    if (res.teacherFeedback && res.teacherFeedback.trim()) {
      reviewHtml += `
        <div style="background:#eff6ff; border:1.5px solid #93c5fd; border-radius:12px; padding:14px 18px; margin-bottom:12px;">
          <div style="font-weight:800; color:#1e40af; font-size:0.95rem; margin-bottom:4px; display:flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-comment-dots"></i> ข้อเสนอแนะจากคุณครูผู้สอน:
          </div>
          <div style="font-size:0.92rem; color:#1e3a8a; white-space:pre-wrap;">${res.teacherFeedback}</div>
          ${res.gradedBy ? `<div style="font-size:0.78rem; color:#64748b; margin-top:6px;">ตรวจโดย: ${res.gradedBy} (${res.gradedAt || ''})</div>` : ''}
        </div>
      `;
    }

    quiz.questions.forEach((q, idx) => {
      const isSubjective = q.qType === 'subjective' || (quiz.type === 'subjective' && q.qType !== 'choice');
      const maxPts = q.points || 1;
      const userAns = (res.userAnswers && res.userAnswers[idx] !== undefined) ? res.userAnswers[idx] : null;
      const reviewImgHtml = renderReviewQuestionImagesHtml(q, idx + 1);
      const qScore = (res.questionScores && res.questionScores[idx] !== undefined) ? res.questionScores[idx] : 0;
      const qComment = (res.questionComments && res.questionComments[idx]) ? res.questionComments[idx] : '';

      if (isSubjective) {
        const typedText = (typeof userAns === 'string') ? userAns : (userAns ? String(userAns) : '');
        reviewHtml += `
          <div class="review-q-card subjective-review ${isPending ? 'pending-review' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="exam-q-num-badge">ข้อที่ ${idx + 1}</span>
                <span class="exam-q-type-pill exam-q-type-subjective"><i class="fa-solid fa-pen-nib"></i> อัตนัย (พิมพ์ตอบ)</span>
              </div>
              ${isPending ? `
                <span class="badge badge-amber" style="font-weight:700;"><i class="fa-solid fa-clock"></i> รอครูตรวจ (${maxPts} คะแนน)</span>
              ` : `
                <span class="badge badge-green" style="font-weight:700;"><i class="fa-solid fa-star"></i> ได้ ${qScore} / ${maxPts} คะแนน</span>
              `}
            </div>
            <div style="font-weight:700; color:#0f172a; font-size:0.95rem; margin-bottom:8px;">${q.question}</div>
            ${reviewImgHtml}
            <div style="margin-top:10px;">
              <div style="font-weight:700; font-size:0.86rem; color:#475569;"><i class="fa-solid fa-user-pen"></i> คำตอบที่พิมพ์ตอบ:</div>
              <div class="review-student-answer-box">
                ${typedText ? typedText : '<span style="color:#94a3b8; font-style:italic;">(ไม่ได้พิมพ์คำตอบ)</span>'}
              </div>
            </div>

            ${qComment ? `
              <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:8px 12px; margin-top:8px; font-size:0.86rem; color:#1e40af;">
                <i class="fa-solid fa-comment-dots"></i> <strong>ข้อเสนอแนะรายข้อ:</strong> ${qComment}
              </div>
            ` : ''}

            ${(q.sampleAnswer || q.explanation) ? `
              <div class="review-model-answer-box">
                <div style="font-weight:700; font-size:0.86rem; margin-bottom:4px;"><i class="fa-solid fa-lightbulb"></i> แนวคำตอบเฉลย / คำอธิบาย:</div>
                <div>${q.sampleAnswer || q.explanation}</div>
              </div>
            ` : ''}
          </div>
        `;
      } else {
        const isCorrect = userAns === q.correctIndex;
        const studentChoiceText = (userAns !== null && userAns >= 0 && q.options && q.options[userAns]) 
          ? `${choiceLabels[userAns]}. ${q.options[userAns]}` 
          : '(ไม่ได้ตอบ)';
        const correctChoiceText = (q.options && q.options[q.correctIndex]) 
          ? `${choiceLabels[q.correctIndex]}. ${q.options[q.correctIndex]}` 
          : '-';

        reviewHtml += `
          <div class="review-q-card ${isCorrect ? 'correct' : 'incorrect'}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="exam-q-num-badge">ข้อที่ ${idx + 1}</span>
                <span class="exam-q-type-pill exam-q-type-choice"><i class="fa-solid fa-list-check"></i> ปรนัย</span>
              </div>
              <span class="badge ${isCorrect ? 'badge-green' : 'badge-red'}" style="font-weight:800; font-size:0.82rem;">
                <i class="${isCorrect ? 'fa-solid fa-check' : 'fa-solid fa-xmark'}"></i> ${isCorrect ? `ตอบถูก (${maxPts} คะแนน)` : 'ตอบผิด (0 คะแนน)'}
              </span>
            </div>
            <div style="font-weight:700; color:#0f172a; font-size:0.95rem; margin-bottom:8px;">${q.question}</div>
            ${reviewImgHtml}
            <div style="font-size:0.88rem; margin:6px 0;">
              <strong>คำตอบของคุณ:</strong> <span style="color:${isCorrect ? '#059669' : '#dc2626'}; font-weight:700;">${studentChoiceText}</span>
            </div>
            ${!isCorrect ? `
              <div style="font-size:0.88rem; color:#059669; font-weight:700; margin:4px 0;">
                <i class="fa-solid fa-circle-check"></i> คำตอบที่ถูกต้อง: ${correctChoiceText}
              </div>
            ` : ''}
            ${qComment ? `
              <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:8px 12px; margin-top:8px; font-size:0.86rem; color:#1e40af;">
                <i class="fa-solid fa-comment-dots"></i> <strong>ข้อเสนอแนะรายข้อ:</strong> ${qComment}
              </div>
            ` : ''}
            ${q.explanation ? `
              <div style="background:#f8fafc; border-radius:8px; padding:8px 12px; margin-top:8px; font-size:0.85rem; color:#475569;">
                <i class="fa-solid fa-circle-info" style="color:var(--primary);"></i> <strong>คำอธิบาย:</strong> ${q.explanation}
              </div>
            ` : ''}
          </div>
        `;
      }
    });

    reviewContainer.innerHTML = reviewHtml;
  }

  openModal('modal-quiz-result');
}

// Open Teacher Quiz Scores Modal
function openQuizScoresModal(quizId) {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์ดูรายงานคะแนนสอบของห้อง");
    return;
  }

  const quiz = quizzesData[quizId];
  if (!quiz) return;

  const course = coursesData[quiz.courseId] || { name: 'วิชาทั่วไป', code: '-' };
  document.getElementById('active-viewing-quiz-id').value = quizId;
  document.getElementById('quiz-scores-subtitle').innerHTML = `
    <span style="color:#60a5fa; font-weight:700;"><i class="fa-solid fa-book"></i> ${course.code || '-'} ${course.name}</span> 
    • <strong style="color:#ffffff;">${quiz.title}</strong> 
    • เกณฑ์ผ่าน ${quiz.passScore}%
  `;

  // Populate Classrooms Filter
  const filterSelect = document.getElementById('quiz-score-class-filter');
  const classSet = new Set();

  // Add classes from students who submitted
  const quizSubs = quizResultsData[quizId] || {};
  Object.values(quizSubs).forEach(sub => {
    if (sub.classLevel && sub.classLevel.trim()) {
      classSet.add(sub.classLevel.trim().replace(/^"|"$/g, ''));
    }
  });

  // Add target classes from quiz
  const targets = quiz.targetClasses || (quiz.targetClass ? quiz.targetClass.split(',').map(s => s.trim()) : ['all']);
  if (!targets.includes('all')) {
    targets.forEach(t => classSet.add(t.replace(/^"|"$/g, '')));
  } else {
    // Add all classes from studentsData
    Object.values(studentsData).forEach(s => {
      if (s.classLevel && s.classLevel.trim()) {
        classSet.add(s.classLevel.trim().replace(/^"|"$/g, ''));
      }
    });
  }

  const sortedClasses = Array.from(classSet).filter(Boolean).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));
  let optionsHtml = `<option value="all">-- ทุกห้องเรียน (${sortedClasses.length} ห้อง) --</option>`;
  sortedClasses.forEach(cls => {
    optionsHtml += `<option value="${cls}">ห้อง ${cls}</option>`;
  });
  filterSelect.innerHTML = optionsHtml;
  filterSelect.value = 'all';

  renderQuizScoresTable();
  openModal('modal-quiz-scores');
}

function renderQuizScoresTable() {
  const quizId = document.getElementById('active-viewing-quiz-id').value;
  const quiz = quizzesData[quizId];
  if (!quiz) return;

  const classFilter = document.getElementById('quiz-score-class-filter').value;
  const tbody = document.getElementById('quiz-scores-table-body');
  const pillsContainer = document.getElementById('quiz-score-summary-pills');

  const quizSubs = quizResultsData[quizId] || {};
  let studentIds = Object.keys(quizSubs);

  // Filter submissions by selected classroom
  if (classFilter && classFilter !== 'all') {
    studentIds = studentIds.filter(sId => {
      const sub = quizSubs[sId];
      const std = studentsData[sId] || {};
      const actualClass = (sub.classLevel || std.classLevel || '').trim().replace(/^"|"$/g, '');
      return actualClass === classFilter;
    });
  }

  // Sort by classroom, then by No (เลขที่)
  studentIds.sort((a, b) => {
    const stdA = studentsData[a] || {};
    const stdB = studentsData[b] || {};
    const classA = (quizSubs[a].classLevel || stdA.classLevel || '').trim();
    const classB = (quizSubs[b].classLevel || stdB.classLevel || '').trim();
    if (classA !== classB) return classA.localeCompare(classB, 'th', { numeric: true });
    const noA = parseInt(stdA.no) || 999;
    const noB = parseInt(stdB.no) || 999;
    return noA - noB;
  });

  // Calculate Statistics
  const totalCount = studentIds.length;
  let pendingCount = 0;
  let gradedCount = 0;
  let passedCount = 0;
  let failedCount = 0;
  let totalScoresSum = 0;

  studentIds.forEach(sId => {
    const sub = quizSubs[sId];
    const isPending = (sub.isGraded === false || sub.status === 'pending');
    if (isPending) {
      pendingCount++;
    } else {
      gradedCount++;
      if (sub.passed) passedCount++;
      else failedCount++;
      totalScoresSum += (sub.score !== undefined ? sub.score : 0);
    }
  });

  const maxScore = quiz.questions ? quiz.questions.reduce((acc, q) => acc + (q.points || 1), 0) : 0;
  const avgScore = gradedCount > 0 ? (totalScoresSum / gradedCount).toFixed(1) : '0';
  const passRate = gradedCount > 0 ? Math.round((passedCount / gradedCount) * 100) : 0;

  // Render Summary Pills
  if (pillsContainer) {
    pillsContainer.innerHTML = `
      <span class="badge badge-purple" style="font-size:0.82rem; font-weight:700; padding:6px 12px; border-radius:8px;">
        <i class="fa-solid fa-users"></i> ผู้เข้าสอบ ${totalCount} คน
      </span>
      ${pendingCount > 0 ? `
        <span class="badge badge-amber" style="font-size:0.82rem; font-weight:700; padding:6px 12px; border-radius:8px;">
          <i class="fa-solid fa-hourglass-half"></i> รอตรวจ ${pendingCount} คน
        </span>
      ` : ''}
      <span class="badge" style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; font-size:0.82rem; font-weight:700; padding:6px 12px; border-radius:8px;">
        <i class="fa-solid fa-calculator"></i> เฉลี่ย ${avgScore} / ${maxScore} คะแนน (ตรวจแล้ว ${gradedCount})
      </span>
      <span class="badge badge-green" style="font-size:0.82rem; font-weight:700; padding:6px 12px; border-radius:8px;">
        <i class="fa-solid fa-circle-check"></i> ผ่าน ${passedCount} คน (${passRate}%)
      </span>
      ${failedCount > 0 ? `
        <span class="badge badge-red" style="font-size:0.82rem; font-weight:700; padding:6px 12px; border-radius:8px;">
          <i class="fa-solid fa-circle-xmark"></i> ไม่ผ่าน ${failedCount} คน
        </span>
      ` : ''}
    `;
  }

  // Render Table Body
  if (totalCount === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="10" style="text-align:center; padding:40px 20px; color:#64748b;">
          <i class="fa-solid fa-inbox" style="font-size:2rem; color:#cbd5e1; display:block; margin-bottom:8px;"></i>
          ยังไม่มีนักเรียนใน${classFilter === 'all' ? 'ระบบ' : 'ห้อง ' + classFilter} ทำแบบทดสอบชุดนี้
        </td>
      </tr>
    `;
    return;
  }

  let html = '';
  studentIds.forEach((studentId, idx) => {
    const sub = quizSubs[studentId];
    const std = studentsData[studentId] || {};
    const no = std.no ? std.no : idx + 1;
    const studentName = sub.studentName || std.name || '-';
    const classLevel = (sub.classLevel || std.classLevel || '-').trim().replace(/^"|"$/g, '');
    const isPending = (sub.isGraded === false || sub.status === 'pending');
    const isPassed = sub.passed;
    const completedAt = sub.completedAt || sub.submittedAt || '-';

    html += `
      <tr style="${isPending ? 'background:#fffdf7;' : ''}">
        <td style="text-align:center; font-weight:600; color:#64748b;">${idx + 1}</td>
        <td style="text-align:center; font-weight:700; color:#1e293b;">${no}</td>
        <td>
          <span class="badge badge-blue" style="font-family:monospace; font-weight:700; font-size:0.85rem;">
            ${studentId}
          </span>
        </td>
        <td>
          <strong style="color:#0f172a; font-size:0.95rem;">${studentName}</strong>
        </td>
        <td>
          <span class="badge badge-purple" style="font-size:0.8rem; font-weight:700;">
            ห้อง ${classLevel}
          </span>
        </td>
        <td style="text-align:center; font-size:0.84rem; color:#64748b;">
          ${completedAt}
        </td>
        <td style="text-align:center;">
          ${isPending ? `
            <span class="badge badge-amber" style="font-weight:700; font-size:0.82rem;">
              <i class="fa-solid fa-hourglass-half"></i> รอตรวจ
            </span>
          ` : `
            <strong style="font-size:1.05rem; color:${isPassed ? '#059669' : '#dc2626'};">
              ${sub.score} / ${sub.totalScore || maxScore}
            </strong>
          `}
        </td>
        <td style="text-align:center; font-weight:700; color:#475569; font-size:0.92rem;">
          ${isPending ? '<span style="color:#94a3b8;">-</span>' : `${sub.percentage}%`}
        </td>
        <td style="text-align:center;">
          ${isPending ? `
            <span class="badge badge-amber" style="font-size:0.8rem; font-weight:800; padding:4px 10px; border-radius:8px;">
              <i class="fa-solid fa-clock"></i> รอตรวจ
            </span>
          ` : `
            <span class="badge ${isPassed ? 'badge-green' : 'badge-red'}" style="font-size:0.8rem; font-weight:800; padding:4px 10px; border-radius:8px;">
              <i class="${isPassed ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark'}"></i> ${isPassed ? 'ผ่านเกณฑ์' : 'ไม่ผ่าน'}
            </span>
          `}
        </td>
        <td style="text-align:center;">
          <div style="display:flex; align-items:center; justify-content:center; gap:6px; flex-wrap:wrap;">
            ${isPending ? `
              <button type="button" class="btn btn-sm btn-warning" onclick="openTeacherGradeQuizModal('${quizId}', '${studentId}')" style="border-radius:8px; padding:5px 10px; font-size:0.8rem; font-weight:700; background:#d97706; border-color:#d97706; color:#ffffff; box-shadow:0 2px 6px rgba(217,119,6,0.3);" title="ตรวจและให้คะแนนข้อสอบ">
                <i class="fa-solid fa-pen-to-square"></i> ตรวจให้คะแนน
              </button>
            ` : `
              <button type="button" class="btn btn-sm btn-outline-primary" onclick="openTeacherGradeQuizModal('${quizId}', '${studentId}')" style="border-radius:8px; padding:5px 9px; font-size:0.8rem; font-weight:700;" title="ตรวจทานหรือแก้ไขคะแนน">
                <i class="fa-solid fa-pen-to-square"></i> ตรวจ/แก้คะแนน
              </button>
            `}
            <button type="button" class="btn btn-sm btn-outline-secondary" onclick="viewQuizResultModal('${quizId}', '${studentId}')" style="border-radius:8px; padding:5px 8px; font-size:0.78rem;" title="ดูผลและเฉลย">
              <i class="fa-solid fa-file-lines"></i>
            </button>
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="resetStudentQuizAttempt('${quizId}', '${studentId}', '${studentName.replace(/'/g, "\\'")}')" style="border-radius:8px; padding:5px 8px; font-size:0.78rem;" title="ลบคะแนนเพื่อให้นักเรียนสอบใหม่">
              <i class="fa-solid fa-rotate-left"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

function resetStudentQuizAttempt(quizId, studentId, studentName) {
  showPopupConfirm(
    "ยืนยันลบคะแนนสอบ", 
    `คุณต้องการลบผลการสอบของ "${studentName}" (รหัส ${studentId}) เพื่อให้นักเรียนสามารถเข้าทำแบบทดสอบใหม่อีกครั้งใช่หรือไม่?`, 
    "ลบคะแนนสอบ", 
    "warning"
  ).then((confirmed) => {
    if (confirmed) {
      deleteData(`quiz_results/${quizId}/${studentId}`).then(() => {
        showPopupSuccess("ลบผลการสอบสำเร็จ", `ลบข้อมูลผลสอบของ ${studentName} เรียบร้อยแล้ว นักเรียนสามารถเข้าทำแบบทดสอบใหม่ได้ทันที`);
        renderQuizScoresTable();
        logActivity(`ลบผลคะแนนสอบของนักเรียน: ${studentName}`);
      });
    }
  });
}


/* -------------------------------------------------------------
   TEACHER QUIZ SUBMISSION GRADING ENGINE (ข้อสอบอัตนัย & ผสม)
------------------------------------------------------------- */
function openTeacherGradeQuizModal(quizId, studentId) {
  if (!currentUser || currentUser.role === 'student') {
    showPopupError("ไม่มีสิทธิ์ดำเนินการ", "นักเรียนไม่มีสิทธิ์เข้าถึงฟังก์ชันตรวจข้อสอบ");
    return;
  }

  const quiz = quizzesData[quizId];
  const res = (quizResultsData[quizId] && quizResultsData[quizId][studentId]) 
    ? quizResultsData[quizId][studentId]
    : null;

  if (!quiz || !res) {
    showPopupError("ไม่พบข้อมูล", "ไม่พบข้อมูลกระดาษคำตอบของนักเรียน");
    return;
  }

  const std = studentsData[studentId] || {};
  const studentName = res.studentName || std.name || '-';
  const classLevel = (res.classLevel || std.classLevel || '-').trim().replace(/^"|"$/g, '');
  const course = coursesData[quiz.courseId] || { name: 'วิชาทั่วไป', code: '-' };

  document.getElementById('active-grading-quiz-id').value = quizId;
  document.getElementById('active-grading-student-id').value = studentId;

  document.getElementById('grade-quiz-subtitle').innerHTML = `
    <span style="color:#60a5fa; font-weight:700;"><i class="fa-solid fa-book"></i> ${course.code || '-'} ${course.name}</span> 
    • <strong style="color:#ffffff;">${quiz.title}</strong>
  `;

  // Student Banner
  const isPending = (res.isGraded === false || res.status === 'pending');
  const studentBanner = document.getElementById('grade-quiz-student-banner');
  if (studentBanner) {
    studentBanner.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:44px; height:44px; border-radius:12px; background:#eff6ff; color:#2563eb; display:flex; align-items:center; justify-content:center; font-size:1.3rem;">
          <i class="fa-solid fa-user-graduate"></i>
        </div>
        <div>
          <div style="font-weight:800; font-size:1.05rem; color:#0f172a;">${studentName} <span class="badge badge-blue" style="font-family:monospace; margin-left:6px;">${studentId}</span></div>
          <div style="font-size:0.84rem; color:#64748b;">ห้อง ${classLevel} • เลขที่ ${std.no || '-'} • ส่งเมื่อ: <strong>${res.completedAt || res.submittedAt || '-'}</strong></div>
        </div>
      </div>
      <div>
        <span class="badge ${isPending ? 'badge-amber' : (res.passed ? 'badge-green' : 'badge-red')}" style="font-size:0.85rem; font-weight:800; padding:6px 14px; border-radius:10px;">
          <i class="${isPending ? 'fa-solid fa-hourglass-half' : (res.passed ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark')}"></i>
          ${isPending ? 'สถานะ: รอตรวจให้คะแนน' : `ตรวจแล้ว (${res.score}/${res.totalScore} คะแนน)`}
        </span>
      </div>
    `;
  }

  // Populate overall feedback
  const feedbackInput = document.getElementById('teacher-quiz-overall-feedback');
  if (feedbackInput) {
    feedbackInput.value = res.teacherFeedback || '';
  }

  // Render question cards for grading
  const container = document.getElementById('quiz-grading-questions-container');
  if (container && quiz.questions) {
    const choiceLabels = ['ก', 'ข', 'ค', 'ง', 'จ'];
    let html = '';

    quiz.questions.forEach((q, idx) => {
      const isSubjective = q.qType === 'subjective' || (quiz.type === 'subjective' && q.qType !== 'choice');
      const maxPts = q.points || 1;
      const userAns = (res.userAnswers && res.userAnswers[idx] !== undefined) ? res.userAnswers[idx] : null;
      const reviewImgHtml = renderReviewQuestionImagesHtml(q, idx + 1);

      // Existing saved score or auto-calculated objective score
      let savedScore = 0;
      if (res.questionScores && res.questionScores[idx] !== undefined) {
        savedScore = res.questionScores[idx];
      } else if (!isSubjective && userAns === q.correctIndex) {
        savedScore = maxPts;
      }

      const savedComment = (res.questionComments && res.questionComments[idx]) ? res.questionComments[idx] : '';

      if (isSubjective) {
        const typedText = (typeof userAns === 'string') ? userAns : (userAns ? String(userAns) : '');
        html += `
          <div class="grading-q-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="exam-q-num-badge">ข้อที่ ${idx + 1}</span>
                <span class="exam-q-type-pill exam-q-type-subjective"><i class="fa-solid fa-pen-nib"></i> อัตนัย (พิมพ์ตอบ)</span>
              </div>
              <span class="badge badge-purple" style="font-weight:700;"><i class="fa-solid fa-star"></i> คะแนนเต็ม ${maxPts} คะแนน</span>
            </div>

            <div style="font-weight:700; color:#0f172a; font-size:0.96rem; margin-bottom:8px; line-height:1.5;">${q.question}</div>
            ${reviewImgHtml}

            <!-- Student Typed Answer -->
            <div style="margin-top:10px;">
              <div style="font-weight:700; font-size:0.86rem; color:#475569; margin-bottom:4px;">
                <i class="fa-solid fa-user-pen" style="color:var(--primary);"></i> คำตอบที่นักเรียนพิมพ์:
              </div>
              <div class="review-student-answer-box" style="white-space:pre-wrap; line-height:1.5; font-size:0.94rem; background:#f8fafc; border:1.5px solid #cbd5e1;">
                ${typedText ? typedText : '<span style="color:#94a3b8; font-style:italic;">(นักเรียนไม่ได้พิมพ์คำตอบ)</span>'}
              </div>
            </div>

            <!-- Model Answer Rubric if available -->
            ${(q.sampleAnswer || q.explanation) ? `
              <div class="review-model-answer-box" style="margin-top:8px;">
                <div style="font-weight:700; font-size:0.86rem; margin-bottom:4px;"><i class="fa-solid fa-lightbulb"></i> แนวคำตอบเฉลย / เกณฑ์การให้คะแนน:</div>
                <div style="white-space:pre-wrap; line-height:1.4;">${q.sampleAnswer || q.explanation}</div>
              </div>
            ` : ''}

            <!-- Teacher Score & Comment Controls -->
            <div class="grading-teacher-score-row">
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <label style="font-weight:700; color:#0f172a; font-size:0.9rem; margin:0;">
                  <i class="fa-solid fa-pen" style="color:#d97706;"></i> ให้คะแนนข้อนี้:
                </label>
                <div style="display:inline-flex; align-items:center; gap:6px;">
                  <input type="number" 
                         id="grading-q-score-${idx}" 
                         class="teacher-q-score-input" 
                         min="0" 
                         max="${maxPts}" 
                         step="0.5" 
                         value="${savedScore}" 
                         data-max="${maxPts}" 
                         oninput="updateTeacherQuizGradingLiveTotal()" 
                         onchange="validateGradingScoreInput(this, ${maxPts})">
                  <span style="font-weight:700; color:#64748b; font-size:0.9rem;">/ ${maxPts}</span>
                </div>

                <!-- Quick Score Buttons -->
                <div style="display:inline-flex; gap:4px;">
                  <button type="button" class="quick-score-btn" onclick="setQuickGradingScore(${idx}, 0)">0</button>
                  ${maxPts > 1 ? `<button type="button" class="quick-score-btn" onclick="setQuickGradingScore(${idx}, ${maxPts / 2})">${maxPts / 2}</button>` : ''}
                  <button type="button" class="quick-score-btn" onclick="setQuickGradingScore(${idx}, ${maxPts})">เต็ม (${maxPts})</button>
                </div>
              </div>

              <!-- Question Comment -->
              <div style="flex:1; min-width:240px;">
                <input type="text" id="grading-q-comment-${idx}" class="form-control" placeholder="ข้อเสนอแนะรายข้อ (ถ้ามี)..." value="${savedComment.replace(/"/g, '&quot;')}" style="font-size:0.86rem; border-radius:8px; padding:6px 12px;">
              </div>
            </div>
          </div>
        `;
      } else {
        const isCorrect = userAns === q.correctIndex;
        const studentChoiceText = (userAns !== null && userAns >= 0 && q.options && q.options[userAns]) 
          ? `${choiceLabels[userAns]}. ${q.options[userAns]}` 
          : '(ไม่ได้ตอบ)';
        const correctChoiceText = (q.options && q.options[q.correctIndex]) 
          ? `${choiceLabels[q.correctIndex]}. ${q.options[q.correctIndex]}` 
          : '-';

        html += `
          <div class="grading-q-card" style="border-left: 5px solid ${isCorrect ? '#10b981' : '#ef4444'};">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="exam-q-num-badge">ข้อที่ ${idx + 1}</span>
                <span class="exam-q-type-pill exam-q-type-choice"><i class="fa-solid fa-list-check"></i> ปรนัย</span>
                <span class="badge ${isCorrect ? 'badge-green' : 'badge-red'}" style="font-weight:800; font-size:0.8rem;">
                  <i class="${isCorrect ? 'fa-solid fa-check' : 'fa-solid fa-xmark'}"></i> ${isCorrect ? 'ตอบถูก' : 'ตอบผิด'}
                </span>
              </div>
              <span class="badge badge-purple" style="font-weight:700;"><i class="fa-solid fa-star"></i> คะแนนเต็ม ${maxPts} คะแนน</span>
            </div>

            <div style="font-weight:700; color:#0f172a; font-size:0.96rem; margin-bottom:8px;">${q.question}</div>
            ${reviewImgHtml}

            <div style="font-size:0.88rem; margin:6px 0;">
              <strong>คำตอบของนักเรียน:</strong> <span style="color:${isCorrect ? '#059669' : '#dc2626'}; font-weight:700;">${studentChoiceText}</span>
            </div>
            ${!isCorrect ? `
              <div style="font-size:0.88rem; color:#059669; font-weight:700; margin:4px 0;">
                <i class="fa-solid fa-circle-check"></i> คำตอบที่ถูกต้อง: ${correctChoiceText}
              </div>
            ` : ''}

            <!-- Objective Score Controls (Teacher can still override if needed) -->
            <div class="grading-teacher-score-row" style="padding:8px 14px; background:#ffffff;">
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <label style="font-weight:700; color:#475569; font-size:0.88rem; margin:0;">
                  คะแนนที่ได้ (ระบบคำนวณ):
                </label>
                <div style="display:inline-flex; align-items:center; gap:6px;">
                  <input type="number" 
                         id="grading-q-score-${idx}" 
                         class="teacher-q-score-input" 
                         min="0" 
                         max="${maxPts}" 
                         step="0.5" 
                         value="${savedScore}" 
                         data-max="${maxPts}" 
                         oninput="updateTeacherQuizGradingLiveTotal()" 
                         onchange="validateGradingScoreInput(this, ${maxPts})">
                  <span style="font-weight:700; color:#64748b; font-size:0.9rem;">/ ${maxPts}</span>
                </div>
              </div>
              <div style="flex:1; min-width:240px;">
                <input type="text" id="grading-q-comment-${idx}" class="form-control" placeholder="ข้อเสนอแนะรายข้อ (ถ้ามี)..." value="${savedComment.replace(/"/g, '&quot;')}" style="font-size:0.86rem; border-radius:8px; padding:6px 12px;">
              </div>
            </div>
          </div>
        `;
      }
    });

    container.innerHTML = html;
  }

  updateTeacherQuizGradingLiveTotal();
  openModal('modal-grade-quiz');
}

function setQuickGradingScore(idx, score) {
  const input = document.getElementById(`grading-q-score-${idx}`);
  if (input) {
    input.value = score;
    updateTeacherQuizGradingLiveTotal();
  }
}

function validateGradingScoreInput(inputEl, maxScore) {
  let val = parseFloat(inputEl.value);
  if (isNaN(val) || val < 0) {
    inputEl.value = 0;
  } else if (val > maxScore) {
    inputEl.value = maxScore;
    showPopupWarning("คะแนนเกินกำหนด", `คะแนนข้อนี้สูงสุดไม่เกิน ${maxScore} คะแนน`);
  }
  updateTeacherQuizGradingLiveTotal();
}

function updateTeacherQuizGradingLiveTotal() {
  const quizId = document.getElementById('active-grading-quiz-id').value;
  const quiz = quizzesData[quizId];
  if (!quiz || !quiz.questions) return;

  let totalScore = 0;
  const maxScore = quiz.questions.reduce((acc, q) => acc + (q.points || 1), 0) || quiz.questions.length;

  quiz.questions.forEach((q, idx) => {
    const input = document.getElementById(`grading-q-score-${idx}`);
    if (input) {
      const val = parseFloat(input.value);
      if (!isNaN(val) && val >= 0) {
        totalScore += val;
      }
    }
  });

  // Round to 2 decimal points if needed
  totalScore = Math.round(totalScore * 10) / 10;
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const passScore = quiz.passScore || 50;
  const isPassed = percentage >= passScore;

  const scoreEl = document.getElementById('teacher-grading-live-score');
  const maxEl = document.getElementById('teacher-grading-live-max');
  const pctEl = document.getElementById('teacher-grading-live-pct');
  const statusEl = document.getElementById('teacher-grading-live-status');

  if (scoreEl) scoreEl.innerText = totalScore;
  if (maxEl) maxEl.innerText = maxScore;
  if (pctEl) pctEl.innerText = `(${percentage}%)`;
  if (statusEl) {
    statusEl.innerHTML = isPassed 
      ? `<span class="badge badge-green" style="font-size:0.95rem; font-weight:800; padding:6px 16px; border-radius:10px;"><i class="fa-solid fa-circle-check"></i> ผ่านเกณฑ์ (${passScore}%)</span>`
      : `<span class="badge badge-red" style="font-size:0.95rem; font-weight:800; padding:6px 16px; border-radius:10px;"><i class="fa-solid fa-circle-xmark"></i> ไม่ผ่านเกณฑ์ (${passScore}%)</span>`;
  }
}

function saveTeacherQuizGrading() {
  const quizId = document.getElementById('active-grading-quiz-id').value;
  const studentId = document.getElementById('active-grading-student-id').value;

  const quiz = quizzesData[quizId];
  const existingRes = (quizResultsData[quizId] && quizResultsData[quizId][studentId]) ? quizResultsData[quizId][studentId] : {};

  if (!quiz || !studentId) return;

  const questions = quiz.questions || [];
  let totalScore = 0;
  const questionScores = [];
  const questionComments = [];

  questions.forEach((q, idx) => {
    const scoreInput = document.getElementById(`grading-q-score-${idx}`);
    const commentInput = document.getElementById(`grading-q-comment-${idx}`);

    let qScore = scoreInput ? parseFloat(scoreInput.value) : 0;
    if (isNaN(qScore) || qScore < 0) qScore = 0;
    const maxPts = q.points || 1;
    if (qScore > maxPts) qScore = maxPts;

    questionScores.push(qScore);
    totalScore += qScore;
    questionComments.push(commentInput ? commentInput.value.trim() : '');
  });

  totalScore = Math.round(totalScore * 10) / 10;
  const maxScore = questions.reduce((acc, q) => acc + (q.points || 1), 0) || questions.length;
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const passScore = quiz.passScore || 50;
  const passed = percentage >= passScore;
  const overallFeedback = document.getElementById('teacher-quiz-overall-feedback')?.value.trim() || '';

  const resultPath = `quiz_results/${quizId}/${studentId}`;
  
  const updatedData = {
    ...existingRes,
    studentId: studentId,
    studentName: existingRes.studentName || (studentsData[studentId] ? studentsData[studentId].name : '-'),
    classLevel: existingRes.classLevel || (studentsData[studentId] ? studentsData[studentId].classLevel : ''),
    score: totalScore,
    totalScore: maxScore,
    percentage: percentage,
    passed: passed,
    isGraded: true,
    status: 'graded',
    questionScores: questionScores,
    questionComments: questionComments,
    teacherFeedback: overallFeedback,
    gradedAt: new Date().toLocaleString('th-TH'),
    gradedBy: currentUser ? currentUser.name : 'คุณครู'
  };

  saveData(resultPath, updatedData).then(() => {
    closeModal('modal-grade-quiz');
    showPopupSuccess("บันทึกผลการตรวจเรียบร้อย", `บันทึกคะแนนของ ${updatedData.studentName} (${totalScore}/${maxScore} คะแนน) เรียบร้อยแล้ว`);
    renderQuizScoresTable();
    logActivity(`ครูตรวจข้อสอบ ${quiz.title} ให้นักเรียน ${updatedData.studentName}: ได้ ${totalScore}/${maxScore} คะแนน`);
  }).catch((err) => {
    showPopupError("เกิดข้อผิดพลาด", "ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง: " + err.message);
  });
}


/* -------------------------------------------------------------
   8. SCORE REPORT MATRIX WITH ROOM FILTER & STUDENT SEARCH
------------------------------------------------------------- */
function resetReportFilters() {
  const repFilter = document.getElementById('report-class-filter');
  const courseFilter = document.getElementById('report-course-filter');
  const searchInput = document.getElementById('report-student-search-input');
  
  if (searchInput) searchInput.value = '';
  if (courseFilter) courseFilter.value = '';
  
  // Set default back to ม.1/1 if available
  const classSet = new Set();
  Object.values(studentsData).forEach(s => {
    if (s.classLevel && s.classLevel.trim()) classSet.add(s.classLevel.trim().replace(/^"|"$/g, ''));
  });
  const sortedClasses = Array.from(classSet).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));
  if (repFilter) {
    if (sortedClasses.includes('ม.1/1')) {
      repFilter.value = 'ม.1/1';
    } else if (sortedClasses.length > 0) {
      repFilter.value = sortedClasses[0];
    } else {
      repFilter.value = 'all';
    }
  }
  
  renderScoreReports();
}

function isVocationalClass(classLevel) {
  if (!classLevel || typeof classLevel !== 'string') return false;
  const clean = classLevel.trim().toLowerCase();
  return clean.includes('ปวช') || clean.includes('ปวส') || clean.includes('voc');
}

function getGradingScaleForClass(classLevel) {
  if (isVocationalClass(classLevel)) {
    return {
      isVocational: true,
      trackLabel: 'สาย ปวช.',
      hwMax: 60,
      quizMax: 40,
      totalMax: 100
    };
  }
  return {
    isVocational: false,
    trackLabel: 'สายสามัญ',
    hwMax: 50,
    quizMax: 50,
    totalMax: 100
  };
}

function renderScoreReports() {
  const tbody = document.getElementById('reports-table-body');
  if (!tbody) return;
  const classFilter = document.getElementById('report-class-filter')?.value;
  const courseFilter = document.getElementById('report-course-filter')?.value;
  const searchQuery = document.getElementById('report-student-search-input')?.value.toLowerCase().trim() || '';

  // Update dynamic header labels & scale indicator badge based on selected classroom
  const scaleBadge = document.getElementById('report-scale-badge');
  const thHw = document.getElementById('report-th-hw');
  const thQuiz = document.getElementById('report-th-quiz');
  const thTotal = document.getElementById('report-th-total');

  if (classFilter && classFilter !== 'all') {
    const scale = getGradingScaleForClass(classFilter);
    if (scaleBadge) {
      scaleBadge.className = `badge ${scale.isVocational ? 'badge-purple' : 'badge-blue'}`;
      scaleBadge.innerHTML = `<i class="fa-solid fa-scale-balanced"></i> เกณฑ์${scale.trackLabel}: คะแนนเก็บ ${scale.hwMax} : คะแนนสอบ ${scale.quizMax} (รวม ${scale.totalMax})`;
    }
    if (thHw) thHw.textContent = `คะแนนการบ้าน (เต็ม ${scale.hwMax})`;
    if (thQuiz) thQuiz.textContent = `คะแนนแบบทดสอบ (เต็ม ${scale.quizMax})`;
    if (thTotal) thTotal.textContent = `คะแนนรวม (เต็ม ${scale.totalMax})`;
  } else {
    if (scaleBadge) {
      scaleBadge.className = 'badge badge-blue';
      scaleBadge.innerHTML = `<i class="fa-solid fa-scale-balanced"></i> เกณฑ์คะแนน: สายสามัญ 50:50 | สาย ปวช. 60:40`;
    }
    if (thHw) thHw.textContent = 'คะแนนการบ้าน (50/60)';
    if (thQuiz) thQuiz.textContent = 'คะแนนแบบทดสอบ (50/40)';
    if (thTotal) thTotal.textContent = 'คะแนนรวม (เต็ม 100)';
  }

  const allStudents = Object.values(studentsData);
  if (allStudents.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:30px;" class="text-muted">ยังไม่มีข้อมูลนักเรียน</td></tr>`;
    return;
  }

  // Pre-filter active homework & quizzes once for all students
  const activeHws = Object.keys(homeworkData)
    .filter(hwId => !courseFilter || homeworkData[hwId].courseId === courseFilter)
    .map(hwId => ({ id: hwId, maxScore: homeworkData[hwId].maxScore || 10 }));

  const activeQuizzes = Object.keys(quizzesData)
    .filter(qId => !courseFilter || quizzesData[qId].courseId === courseFilter)
    .map(qId => ({ id: qId }));

  // Filter students by classroom and search query
  let filteredStudents = allStudents.filter(std => {
    const sClass = (std.classLevel || '').trim().replace(/^"|"$/g, '');
    if (classFilter && classFilter !== 'all' && sClass !== classFilter) {
      return false;
    }

    if (searchQuery) {
      const sNo = String(std.no || '').toLowerCase();
      const sId = String(std.studentId || '').toLowerCase();
      const sName = String(std.name || '').toLowerCase();
      if (!sNo.includes(searchQuery) && !sId.includes(searchQuery) && !sName.includes(searchQuery)) {
        return false;
      }
    }
    return true;
  });

  if (filteredStudents.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:35px 20px;" class="text-muted"><i class="fa-solid fa-magnifying-glass fa-2x" style="margin-bottom:8px; display:block; color:#94a3b8;"></i>ไม่พบข้อมูลคะแนนตามเงื่อนไขที่เลือก</td></tr>`;
    return;
  }

  // Sort by student number (no) ascending, then studentId
  filteredStudents.sort((a, b) => {
    const noA = parseInt(a.no) || 9999;
    const noB = parseInt(b.no) || 9999;
    if (noA !== noB) return noA - noB;
    return (a.studentId || '').localeCompare(b.studentId || '', 'th');
  });

  let html = '';
  filteredStudents.forEach(std => {
    const studentId = std.studentId;
    const stdScale = getGradingScaleForClass(std.classLevel);
    const totalHwPossible = stdScale.hwMax;
    const totalQuizPossible = stdScale.quizMax;
    const totalPossible = stdScale.totalMax;

    let totalHwEarned = 0;
    for (let h = 0; h < activeHws.length; h++) {
      const hw = activeHws[h];
      const sub = submissionsData[hw.id]?.[studentId];
      if (sub && sub.score !== undefined && sub.score !== '' && !isNaN(Number(sub.score))) {
        totalHwEarned += Number(sub.score);
      }
    }
    totalHwEarned = Math.round(totalHwEarned * 10) / 10;

    let totalQuizEarned = 0;
    for (let q = 0; q < activeQuizzes.length; q++) {
      const quiz = activeQuizzes[q];
      const qRes = quizResultsData[quiz.id]?.[studentId];
      if (qRes && qRes.isGraded !== false && qRes.score !== undefined && qRes.score !== '' && !isNaN(Number(qRes.score))) {
        totalQuizEarned += Number(qRes.score);
      }
    }
    totalQuizEarned = Math.round(totalQuizEarned * 10) / 10;

    const totalEarned = Math.round((totalHwEarned + totalQuizEarned) * 10) / 10;
    const percent = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;

    html += `
      <tr>
        <td style="text-align:center; font-weight:700; color:#64748b;">${std.no || '-'}</td>
        <td><code style="font-weight:700; font-size:0.9rem;">${std.studentId}</code></td>
        <td><strong>${std.name}</strong></td>
        <td style="text-align:center;">
          <span class="badge ${stdScale.isVocational ? 'badge-purple' : 'badge-yellow'}" style="font-weight:700;">ห้อง ${std.classLevel || '-'}</span>
        </td>
        <td style="text-align:center; font-weight:600;">${totalHwEarned} <span style="font-size:0.8rem; color:#64748b;">/ ${totalHwPossible}</span></td>
        <td style="text-align:center; font-weight:600;">${totalQuizEarned} <span style="font-size:0.8rem; color:#64748b;">/ ${totalQuizPossible}</span></td>
        <td style="text-align:center;">
          <strong style="color:var(--primary); font-size:1.05rem;">${totalEarned} / ${totalPossible}</strong> 
          <span class="badge ${percent >= 50 ? 'badge-green' : 'badge-red'}" style="margin-left:6px; font-weight:800;">${percent}%</span>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}


/* -------------------------------------------------------------
   9. USER MANAGEMENT (SEARCH & 10-PER-PAGE PAGINATION)
------------------------------------------------------------- */
let userManagementCurrentPage = 1;
const USERS_PER_PAGE = 10;

function onUserSearchInput() {
  userManagementCurrentPage = 1;
  renderUsersTable();
}

function onUserFilterChange() {
  userManagementCurrentPage = 1;
  renderUsersTable();
}

function resetUserFilters() {
  const searchInput = document.getElementById('user-search-input');
  const roleFilter = document.getElementById('user-role-filter');
  if (searchInput) searchInput.value = '';
  if (roleFilter) roleFilter.value = 'all';
  userManagementCurrentPage = 1;
  renderUsersTable();
}

function changeUsersPage(page) {
  userManagementCurrentPage = page;
  renderUsersTable();
}

function renderUsersTable() {
  const tbody = document.getElementById('users-table-body');
  const paginationInfo = document.getElementById('users-pagination-info');
  const paginationControls = document.getElementById('users-pagination-controls');
  if (!tbody) return;

  const searchInput = document.getElementById('user-search-input');
  const roleFilter = document.getElementById('user-role-filter');
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const selectedRole = roleFilter ? roleFilter.value : 'all';

  let userKeys = Object.keys(usersData);

  if (userKeys.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px;" class="text-muted">กำลังโหลดข้อมูลผู้ใช้...</td></tr>`;
    if (paginationInfo) paginationInfo.innerText = `แสดง 0 - 0 จากทั้งหมด 0 คน`;
    if (paginationControls) paginationControls.innerHTML = '';
    return;
  }

  // Filter users by search term and role
  const filteredUsers = userKeys
    .map(username => usersData[username])
    .filter(u => {
      if (!u) return false;

      // Role filter
      if (selectedRole !== 'all') {
        const uRole = u.role || 'teacher';
        if (selectedRole === 'teacher' && uRole !== 'teacher') return false;
        if (selectedRole === 'admin' && uRole !== 'admin') return false;
        if (selectedRole === 'student' && uRole !== 'student') return false;
      }

      // Text search filter
      if (query) {
        const username = (u.username || '').toLowerCase();
        const name = (u.name || '').toLowerCase();
        const studentId = (u.studentId || '').toLowerCase();
        const classLevel = (u.classLevel || '').toLowerCase();
        const role = (u.role || '').toLowerCase();
        const roleTh = role === 'admin' ? 'ผู้ดูแลระบบ' : (role === 'student' ? 'นักเรียน' : 'ครู บุคลากร');

        const match = username.includes(query) || 
                      name.includes(query) || 
                      studentId.includes(query) || 
                      classLevel.includes(query) || 
                      roleTh.includes(query);
        if (!match) return false;
      }

      return true;
    });

  const totalFiltered = filteredUsers.length;
  const totalPages = Math.ceil(totalFiltered / USERS_PER_PAGE) || 1;

  // Boundary check
  if (userManagementCurrentPage > totalPages) {
    userManagementCurrentPage = totalPages;
  }
  if (userManagementCurrentPage < 1) {
    userManagementCurrentPage = 1;
  }

  // Slice items for current page (10 per page)
  const startIndex = (userManagementCurrentPage - 1) * USERS_PER_PAGE;
  const endIndex = Math.min(startIndex + USERS_PER_PAGE, totalFiltered);
  const pageItems = filteredUsers.slice(startIndex, endIndex);

  if (pageItems.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; padding:35px 20px;" class="text-muted">
          <i class="fa-solid fa-user-slash" style="font-size:2rem; margin-bottom:8px; display:block; color:#94a3b8;"></i>
          ไม่พบผู้ใช้งานที่ตรงกับเงื่อนไขการค้นหา "${query}"
        </td>
      </tr>
    `;
    if (paginationInfo) paginationInfo.innerText = `ไม่พบข้อมูลผู้ใช้งาน`;
    if (paginationControls) paginationControls.innerHTML = '';
    return;
  }

  // Render table rows
  let html = '';
  pageItems.forEach((u, index) => {
    const rowNumber = startIndex + index + 1;
    let roleBadge = `<span class="badge badge-blue"><i class="fa-solid fa-chalkboard-user"></i> ครู / บุคลากร</span>`;
    if (u.role === 'admin') roleBadge = `<span class="badge badge-purple"><i class="fa-solid fa-shield-halved"></i> ผู้ดูแลระบบ</span>`;
    if (u.role === 'student') roleBadge = `<span class="badge badge-green"><i class="fa-solid fa-user-graduate"></i> นักเรียน</span>`;

    html += `
      <tr>
        <td style="text-align:center; font-weight:700; color:#64748b;">${rowNumber}</td>
        <td><code style="font-weight:700; font-size:0.92rem; color:#1d4ed8; background:#eff6ff; padding:2px 8px; border-radius:6px; border:1px solid #bfdbfe;">${u.username}</code></td>
        <td><strong>${u.name}</strong></td>
        <td style="text-align:center;">${roleBadge}</td>
        <td>
          ${u.classLevel ? `<span class="badge badge-yellow" style="font-weight:700;">ระดับชั้น ${u.classLevel}</span>` : ''}
          ${u.studentId ? `<span class="badge badge-blue" style="font-family:monospace; margin-left:4px;">รหัส ${u.studentId}</span>` : ''}
          ${!u.classLevel && !u.studentId ? '<span style="color:#94a3b8;">-</span>' : ''}
        </td>
        <td style="text-align:center;">
          <button class="btn btn-sm btn-secondary" onclick="openChangePasswordModal('${u.username}')" style="border-radius:8px; font-weight:600; padding:5px 10px;" title="เปลี่ยนรหัสผ่าน">
            <i class="fa-solid fa-key"></i> เปลี่ยนรหัส
          </button>
        </td>
      </tr>
    `;
  });
  tbody.innerHTML = html;

  // Render pagination info
  if (paginationInfo) {
    paginationInfo.innerHTML = `แสดง <strong>${startIndex + 1} - ${endIndex}</strong> จากทั้งหมด <strong>${totalFiltered}</strong> คน (หน้า ${userManagementCurrentPage}/${totalPages})`;
  }

  // Render pagination buttons (Page 1, 2, 3, 4, 5... Previous, Next)
  if (paginationControls) {
    let pagesHtml = '';

    // First & Previous Buttons
    pagesHtml += `
      <button class="page-btn" onclick="changeUsersPage(1)" ${userManagementCurrentPage === 1 ? 'disabled' : ''} title="หน้าแรก">
        <i class="fa-solid fa-angles-left"></i>
      </button>
      <button class="page-btn" onclick="changeUsersPage(${userManagementCurrentPage - 1})" ${userManagementCurrentPage === 1 ? 'disabled' : ''} title="ก่อนหน้า">
        <i class="fa-solid fa-angle-left"></i>
      </button>
    `;

    // Smart Page Numbers (show up to 5 adjacent pages with dots)
    const maxVisibleButtons = 5;
    let startPage = Math.max(1, userManagementCurrentPage - Math.floor(maxVisibleButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1);

    if (endPage - startPage + 1 < maxVisibleButtons) {
      startPage = Math.max(1, endPage - maxVisibleButtons + 1);
    }

    if (startPage > 1) {
      pagesHtml += `<button class="page-btn" onclick="changeUsersPage(1)">1</button>`;
      if (startPage > 2) pagesHtml += `<span class="page-dots">...</span>`;
    }

    for (let p = startPage; p <= endPage; p++) {
      pagesHtml += `
        <button class="page-btn ${p === userManagementCurrentPage ? 'active' : ''}" onclick="changeUsersPage(${p})">
          ${p}
        </button>
      `;
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) pagesHtml += `<span class="page-dots">...</span>`;
      pagesHtml += `<button class="page-btn" onclick="changeUsersPage(${totalPages})">${totalPages}</button>`;
    }

    // Next & Last Buttons
    pagesHtml += `
      <button class="page-btn" onclick="changeUsersPage(${userManagementCurrentPage + 1})" ${userManagementCurrentPage === totalPages ? 'disabled' : ''} title="ถัดไป">
        <i class="fa-solid fa-angle-right"></i>
      </button>
      <button class="page-btn" onclick="changeUsersPage(${totalPages})" ${userManagementCurrentPage === totalPages ? 'disabled' : ''} title="หน้าสุดท้าย">
        <i class="fa-solid fa-angles-right"></i>
      </button>
    `;

    paginationControls.innerHTML = pagesHtml;
  }
}

function openAddUserModal() {
  document.getElementById('new-username').value = '';
  document.getElementById('new-user-fullname').value = '';
  document.getElementById('new-user-password').value = '';
  openModal('modal-add-user');
}

function toggleUserFormFields() {
  // Can add dynamic field behavior if needed
}

function saveUserForm(e) {
  e.preventDefault();
  const role = document.getElementById('new-user-role').value;
  const username = document.getElementById('new-username').value.trim();
  const name = document.getElementById('new-user-fullname').value.trim();
  const password = document.getElementById('new-user-password').value.trim();

  saveData(`users/${username}`, {
    username,
    name,
    password,
    role,
    createdAt: new Date().toISOString()
  }).then(() => {
    closeModal('modal-add-user');
    showPopupSuccess("สร้างผู้ใช้สำเร็จ!", `สร้างบัญชีผู้ใช้งาน ${name} (${role}) เรียบร้อยแล้ว`);
    logActivity(`เพิ่มผู้ใช้งานใหม่: ${name} (${role})`);
  });
}

function openChangePasswordModal(username) {
  const u = usersData[username];
  if (!u) return;

  document.getElementById('change-pwd-username').value = username;
  document.getElementById('change-pwd-target-info').innerText = `ผู้ใช้งาน: ${u.name} (${u.username})`;
  document.getElementById('target-new-password').value = '';
  openModal('modal-change-password');
}

function saveChangePassword(e) {
  e.preventDefault();
  const username = document.getElementById('change-pwd-username').value;
  const newPassword = document.getElementById('target-new-password').value.trim();

  updateData(`users/${username}`, {
    password: newPassword
  }).then(() => {
    closeModal('modal-change-password');
    showPopupSuccess("เปลี่ยนรหัสผ่านสำเร็จ!", `อัปเดตรหัสผ่านใหม่สำหรับ ${username} เรียบร้อยแล้ว`);
    logActivity(`เปลี่ยนรหัสผ่านสำหรับผู้ใช้: ${username}`);
  });
}


/* -------------------------------------------------------------
   10. MODAL & INTERACTIVE PDF VIEWER UTILITIES
------------------------------------------------------------- */
function openModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.add('active');
}

function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.remove('active');
}

let currentActivePdfDoc = null;
let currentPdfRenderScale = 1.0;
let currentActivePdfDataOrUrl = null;
let currentActiveFileTitle = 'document';

function convertDataURIToBinary(dataURI) {
  const base64Index = dataURI.indexOf(';base64,');
  let base64 = dataURI;
  if (base64Index !== -1) {
    base64 = dataURI.substring(base64Index + ';base64,'.length);
  }
  const raw = window.atob(base64);
  const rawLength = raw.length;
  const array = new Uint8Array(new ArrayBuffer(rawLength));
  for (let i = 0; i < rawLength; i++) {
    array[i] = raw.charCodeAt(i);
  }
  return array;
}

function zoomPdf(delta) {
  if (!currentActivePdfDoc) return;
  const newScale = Math.min(3.0, Math.max(0.4, currentPdfRenderScale + delta));
  if (Math.abs(newScale - currentPdfRenderScale) < 0.05) return;
  currentPdfRenderScale = newScale;
  renderPdfPages();
}

function resetPdfZoom() {
  if (!currentActivePdfDoc) return;
  calculatePdfFitScale();
  renderPdfPages();
}

function convertDataURIToBinary(dataURI) {
  try {
    const base64Index = dataURI.indexOf(';base64,') + ';base64,'.length;
    const base64 = dataURI.substring(base64Index);
    const raw = window.atob(base64);
    const rawLength = raw.length;
    const array = new Uint8Array(new ArrayBuffer(rawLength));
    for (let i = 0; i < rawLength; i++) {
      array[i] = raw.charCodeAt(i);
    }
    return array;
  } catch (e) {
    console.error("Error converting DataURI to Binary:", e);
    return new Uint8Array();
  }
}

function openPdfInNewTab() {
  if (!currentActivePdfDataOrUrl) return;

  if (currentActivePdfDataOrUrl.startsWith('data:application/pdf')) {
    const blob = getPdfBlob(currentActivePdfDataOrUrl);
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, '_blank');
  } else if (currentActivePdfDataOrUrl.includes('res.cloudinary.com') && currentActivePdfDataOrUrl.includes('image/upload')) {
    // If it's an existing Cloudinary PDF with delivery restrictions, open the JPG/PNG page image render
    const imgUrl = currentActivePdfDataOrUrl.replace(/\.pdf(\?.*)?$/i, '.jpg');
    window.open(imgUrl, '_blank');
  } else {
    window.open(currentActivePdfDataOrUrl, '_blank');
  }
}

function getPdfBlob(base64DataUrl) {
  try {
    const parts = base64DataUrl.split(';base64,');
    const contentType = parts[0].split(':')[1] || 'application/pdf';
    const raw = window.atob(parts[1]);
    const rawLength = raw.length;
    const uInt8Array = new Uint8Array(rawLength);
    for (let i = 0; i < rawLength; ++i) {
      uInt8Array[i] = raw.charCodeAt(i);
    }
    return new Blob([uInt8Array], { type: contentType });
  } catch (err) {
    return new Blob([base64DataUrl], { type: 'application/pdf' });
  }
}

function getPdfBlobUrl(base64DataUrl) {
  try {
    if (!base64DataUrl || !base64DataUrl.startsWith('data:application/pdf')) {
      return base64DataUrl;
    }
    const blob = getPdfBlob(base64DataUrl);
    return URL.createObjectURL(blob);
  } catch (err) {
    console.warn("Error converting base64 to blob:", err);
    return base64DataUrl;
  }
}

function calculatePdfFitScale() {
  if (!currentActivePdfDoc) return;
  const container = document.getElementById('file-preview-body');
  const availableWidth = container ? (container.clientWidth - 36) : (window.innerWidth - 60);
  const defaultPageWidth = 595;
  const fitScale = Math.min(1.6, Math.max(0.45, availableWidth / defaultPageWidth));
  currentPdfRenderScale = fitScale;
}

async function renderPdfPages() {
  if (!currentActivePdfDoc) return;

  const container = document.getElementById('file-preview-body');
  const zoomText = document.getElementById('pdf-zoom-level-text');
  const pageInfo = document.getElementById('pdf-page-count-info');

  if (zoomText) {
    zoomText.innerText = `${Math.round(currentPdfRenderScale * 100)}%`;
  }
  if (pageInfo) {
    pageInfo.innerText = `เอกสารทั้งหมด ${currentActivePdfDoc.numPages} หน้า`;
  }

  container.innerHTML = '';

  const pagesWrapper = document.createElement('div');
  pagesWrapper.id = 'pdf-pages-scroll-wrapper';
  pagesWrapper.style.cssText = 'width:100%; display:flex; flex-direction:column; align-items:center; gap:16px; padding:12px 6px;';
  container.appendChild(pagesWrapper);

  const pixelRatio = Math.min(2, window.devicePixelRatio || 1);

  for (let pageNum = 1; pageNum <= currentActivePdfDoc.numPages; pageNum++) {
    try {
      const page = await currentActivePdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale: currentPdfRenderScale });

      const pageCard = document.createElement('div');
      pageCard.style.cssText = 'background:#ffffff; box-shadow:0 6px 20px rgba(0,0,0,0.3); border-radius:8px; overflow:hidden; position:relative; max-width:100%;';

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = Math.floor(viewport.width * pixelRatio);
      canvas.height = Math.floor(viewport.height * pixelRatio);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      canvas.style.maxWidth = '100%';
      canvas.style.display = 'block';

      ctx.scale(pixelRatio, pixelRatio);

      const pageBadge = document.createElement('div');
      pageBadge.innerText = `หน้า ${pageNum} / ${currentActivePdfDoc.numPages}`;
      pageBadge.style.cssText = 'position:absolute; bottom:8px; right:8px; background:rgba(15,23,42,0.75); color:#fff; font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:6px; pointer-events:none; backdrop-filter:blur(4px);';

      pageCard.appendChild(canvas);
      pageCard.appendChild(pageBadge);
      pagesWrapper.appendChild(pageCard);

      await page.render({
        canvasContext: ctx,
        viewport: viewport
      }).promise;
    } catch (pageErr) {
      console.warn(`Error rendering PDF page ${pageNum}:`, pageErr);
    }
  }
}

async function showPDFPreviewModal(fileUrl, fileTitle = 'เอกสารคำสั่งงาน PDF') {
  if (!fileUrl) return;

  fileUrl = fileUrl.replace(/^http:\/\//i, 'https://');
  const isPdf = fileUrl.includes('application/pdf') || fileUrl.includes('.pdf') || fileUrl.toLowerCase().includes('pdf');

  currentActivePdfDataOrUrl = fileUrl;
  currentActiveFileTitle = fileTitle;

  const titleEl = document.getElementById('file-preview-title');
  if (titleEl) {
    titleEl.innerHTML = `<i class="${isPdf ? 'fa-solid fa-file-pdf' : 'fa-solid fa-image'}" style="color:${isPdf ? '#ef4444' : '#2563eb'};"></i> ${fileTitle}`;
  }

  const zoomControls = document.getElementById('pdf-zoom-controls');
  const pageInfo = document.getElementById('pdf-page-count-info');
  const container = document.getElementById('file-preview-body');
  const downloadBtn = document.getElementById('file-preview-download');

  if (downloadBtn) {
    if (fileUrl.startsWith('data:application/pdf')) {
      const blob = getPdfBlob(fileUrl);
      downloadBtn.href = URL.createObjectURL(blob);
    } else {
      downloadBtn.href = fileUrl;
    }
    downloadBtn.setAttribute('download', `${fileTitle || 'document'}.pdf`);
  }

  openModal('modal-file-preview');

  if (!container) return;

  if (isPdf) {
    if (zoomControls) zoomControls.style.display = 'inline-flex';
    if (pageInfo) pageInfo.innerText = 'กำลังโหลดเอกสาร...';
    container.style.background = '#334155';

    container.innerHTML = `
      <div style="padding:60px 20px; text-align:center; color:#e2e8f0;">
        <i class="fa-solid fa-spinner fa-spin fa-3x" style="color:#38bdf8; margin-bottom:16px;"></i>
        <h4 style="font-weight:700; color:#ffffff; font-size:1.15rem;">กำลังเรนเดอร์เอกสาร PDF...</h4>
        <p style="font-size:0.86rem; color:#94a3b8; margin-top:4px;">ระบบกำลังเตรียมหน้าเอกสารสำหรับมือถือและแท็บเล็ต</p>
      </div>
    `;

    try {
      if (typeof window.pdfjsLib === 'undefined') {
        throw new Error("pdfjsLib not available");
      }

      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

      let loadingTask;
      if (fileUrl.startsWith('data:application/pdf')) {
        const pdfBytes = convertDataURIToBinary(fileUrl);
        loadingTask = window.pdfjsLib.getDocument({ data: pdfBytes });
      } else {
        loadingTask = window.pdfjsLib.getDocument(fileUrl);
      }

      const pdfDoc = await loadingTask.promise;
      currentActivePdfDoc = pdfDoc;

      calculatePdfFitScale();
      await renderPdfPages();

    } catch (err) {
      console.error("PDF.js loading failed, using fallback:", err);
      if (pageInfo) pageInfo.innerText = '';
      if (zoomControls) zoomControls.style.display = 'none';

      const isCloudinaryPdf = fileUrl.includes('res.cloudinary.com') && fileUrl.includes('image/upload');
      const fallbackImageUrl = isCloudinaryPdf ? fileUrl.replace(/\.pdf(\?.*)?$/i, '.jpg') : null;

      container.innerHTML = `
        <div style="padding:20px 10px; text-align:center; color:#e2e8f0; width:100%; max-width:800px; margin:auto;">
          ${fallbackImageUrl ? `
            <div style="margin-bottom:16px; background:#ffffff; padding:12px; border-radius:12px; box-shadow:0 4px 16px rgba(0,0,0,0.25);">
              <img src="${fallbackImageUrl}" alt="${fileTitle}" style="max-width:100%; max-height:65vh; object-fit:contain; border-radius:8px;" onerror="this.style.display='none'">
            </div>
          ` : `
            <div style="width:64px; height:64px; border-radius:50%; background:rgba(239,68,68,0.2); color:#ef4444; display:flex; align-items:center; justify-content:center; font-size:1.8rem; margin:0 auto 16px;">
              <i class="fa-solid fa-file-pdf"></i>
            </div>
          `}
          <h4 style="font-weight:800; color:#ffffff; font-size:1.15rem; margin-bottom:8px;">${fileTitle}</h4>
          <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:16px; line-height:1.5;">
            ${fallbackImageUrl ? 'แสดงตัวอย่างภาพหน้าแรกของเอกสาร (หรือกดปุ่มด้านล่างเพื่อเปิดอ่าน/ดาวน์โหลด)' : 'กดปุ่มด้านล่างเพื่อเปิดอ่านเอกสาร PDF ในแท็บใหม่ หรือดาวน์โหลดลงในโทรศัพท์/ไอแพดของคุณได้ทันที'}
          </p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" onclick="openPdfInNewTab()" style="border-radius:10px; font-weight:700; padding:10px 18px;">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดดูเอกสาร
            </button>
            <a href="${fileUrl.startsWith('data:') ? getPdfBlobUrl(fileUrl) : fileUrl}" download="${fileTitle || 'document'}.pdf" class="btn btn-success" style="border-radius:10px; font-weight:700; padding:10px 18px;">
              <i class="fa-solid fa-download"></i> ดาวน์โหลด PDF
            </a>
          </div>
        </div>
      `;
    }

  } else {
    // Image File Preview
    if (zoomControls) zoomControls.style.display = 'none';
    if (pageInfo) pageInfo.innerText = '';
    container.style.background = '#f8fafc';
    container.innerHTML = `
      <div style="padding:16px; text-align:center;">
        <img src="${fileUrl}" style="max-width:100%; max-height:75vh; object-fit:contain; border-radius:12px; box-shadow:0 6px 20px rgba(0,0,0,0.15);" alt="ตัวอย่างรูปภาพ">
      </div>
    `;
  }
}

// Backward compatibility alias
function openFilePreviewModal(fileUrl, fileTitle) {
  showPDFPreviewModal(fileUrl, fileTitle);
}

function openLightbox(imageUrl) {
  showPDFPreviewModal(imageUrl, 'รูปภาพชิ้นงาน');
}

/* -------------------------------------------------------------
   11. LIVE DIGITAL CLOCK (Header Clock)
------------------------------------------------------------- */
function updateLiveClock() {
  const clockEl = document.getElementById('live-clock-time');
  if (!clockEl) return;
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  clockEl.innerText = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateLiveClock, 1000);
updateLiveClock();

/* -------------------------------------------------------------
   12. IPAD / TABLET INTERACTIVE DRAWING, HANDWRITING & COLORING STUDIO
       (Vector Movable/Resizable Flowchart Shapes + Multi-Sheet Editable Pages)
------------------------------------------------------------- */
const hwDrawState = {
  initialized: false,
  isDrawing: false,
  tool: 'pen',          // 'pen' | 'select' | 'brush' | 'highlighter' | 'bucket' | 'text' | 'eraser' | 'pan' | FLOWCHART_SHAPE_TOOLS
  color: '#0f172a',
  strokeSize: 4,
  paperType: 'lined',   // 'blank' | 'lined' | 'grid' | 'custom'
  orientation: 'portrait', // 'portrait' (820x1140) | 'landscape' (1100x780)
  zoom: 0.75,           // Default initial paper zoom: 75%
  startX: 0,
  startY: 0,
  lastX: 0,
  lastY: 0,
  points: [],
  dragSnapshot: null,
  customBgImage: null,
  worksheetPdfDoc: null,
  worksheetPdfPage: 1,
  worksheetPdfTotal: 1,
  // Interactive Vector Flowchart Shapes on current sheet
  shapes: [],
  selectedShapeId: null,
  shapeInteraction: null, // { mode: 'create' | 'move' | 'resize', shapeId, handle, origShape, startX, startY }
  editingShapeTextId: null,
  // Multi-Sheet Editable History
  sheets: [],
  currentSheetIndex: 0,
  undoStack: [],
  redoStack: [],
  maxHistory: 25,
  pendingTextX: 100,
  pendingTextY: 100,
  hasInkOnCurrentSheet: false
};

const FLOWCHART_SHAPE_TOOLS = [
  'line',
  'arrow',
  'rect',
  'circle',
  'diamond',
  'fc-terminator',
  'fc-io',
  'fc-manual-input',
  'fc-display',
  'fc-document',
  'fc-subroutine',
  'fc-offpage'
];

function cloneHwShapesList(shapesArr) {
  if (!Array.isArray(shapesArr)) return [];
  return shapesArr.map(s => ({ ...s }));
}

function createBlankSheetEntry(index = 0) {
  return {
    id: `sheet_${Date.now()}_${Math.random().toString(36).slice(2, 7)}_${index}`,
    paperType: hwDrawState.paperType || 'lined',
    orientation: hwDrawState.orientation || 'portrait',
    customBgImage: hwDrawState.customBgImage || null,
    worksheetPdfPage: hwDrawState.worksheetPdfPage || 1,
    rasterData: null,
    shapes: [],
    undoStack: [],
    redoStack: []
  };
}

function openSubmitHomeworkWithDrawing(hwId) {
  openSubmitHomeworkModal(hwId);
  setTimeout(() => {
    openHomeworkDrawingStudio();
  }, 120);
}

function openHomeworkDrawingStudio(autoLoadWorksheet = false, targetSheetIdx = null) {
  const hwId = document.getElementById('submit-hw-id')?.value;
  const hw = hwId ? homeworkData[hwId] : null;

  const subtitleEl = document.getElementById('hw-canvas-subtitle');
  const worksheetBtn = document.getElementById('btn-load-teacher-worksheet');
  const pdfPager = document.getElementById('hw-worksheet-pdf-pager');

  if (subtitleEl) {
    subtitleEl.innerText = hw
      ? `• ${hw.title} (${hw.maxScore} คะแนน)`
      : '';
  }

  let teacherFileUrl = null;
  if (hw) {
    if (hw.pdfs && Array.isArray(hw.pdfs) && hw.pdfs.length > 0 && hw.pdfs[0].url) {
      teacherFileUrl = hw.pdfs[0].url;
    } else if (hw.imageUrl) {
      teacherFileUrl = hw.imageUrl;
    }
  }
  if (worksheetBtn) {
    worksheetBtn.style.display = teacherFileUrl ? 'inline-flex' : 'none';
  }
  if (pdfPager && !hwDrawState.worksheetPdfDoc) {
    pdfPager.style.display = 'none';
  }

  initHwCanvasEvents();
  openModal('modal-homework-canvas');

  setTimeout(() => {
    // Initialize first sheet if none exist yet (Default: Portrait A4 at 75% zoom)
    if (!Array.isArray(hwDrawState.sheets) || hwDrawState.sheets.length === 0) {
      hwDrawState.orientation = 'portrait';
      hwDrawState.zoom = 0.75;
      applyCanvasOrientationDimensions('portrait');
      hwDrawState.sheets = [createBlankSheetEntry(0)];
      hwDrawState.currentSheetIndex = 0;
      hwDrawState.shapes = [];
      hwDrawState.selectedShapeId = null;
      setHwCanvasPaper(hwDrawState.paperType || 'lined');
      clearHwDrawLayerOnly();
      hwDrawState.undoStack = [];
      hwDrawState.redoStack = [];
      pushHwUndoState();
      saveCurrentSheetStateToMemory();
    } else if (targetSheetIdx !== null && targetSheetIdx >= 0 && targetSheetIdx < hwDrawState.sheets.length) {
      loadSheetStateFromMemory(targetSheetIdx);
    } else {
      loadSheetStateFromMemory(hwDrawState.currentSheetIndex);
    }

    renderHwSheetsNavTabs();
    applyHwCanvasZoom();

    if (autoLoadWorksheet && teacherFileUrl) {
      loadTeacherWorksheetToCanvas();
    }
  }, 80);
}

// Multi-Sheet Page Manager (สลับกลับไปแก้ไขแผ่นกระดาษเก่าได้ตลอดเวลา)
function saveCurrentSheetStateToMemory() {
  if (!Array.isArray(hwDrawState.sheets) || hwDrawState.sheets.length === 0) return;
  const idx = hwDrawState.currentSheetIndex;
  if (idx < 0 || idx >= hwDrawState.sheets.length) return;

  const drawCanvas = document.getElementById('hw-draw-canvas');
  let rasterSnap = null;
  if (drawCanvas) {
    const ctx = drawCanvas.getContext('2d');
    rasterSnap = ctx.getImageData(0, 0, drawCanvas.width, drawCanvas.height);
  }

  const sheet = hwDrawState.sheets[idx];
  sheet.paperType = hwDrawState.paperType;
  sheet.orientation = hwDrawState.orientation;
  sheet.customBgImage = hwDrawState.customBgImage;
  sheet.worksheetPdfPage = hwDrawState.worksheetPdfPage;
  sheet.rasterData = rasterSnap;
  sheet.shapes = cloneHwShapesList(hwDrawState.shapes);
  sheet.undoStack = hwDrawState.undoStack.slice();
  sheet.redoStack = hwDrawState.redoStack.slice();
}

function loadSheetStateFromMemory(targetIndex) {
  if (!Array.isArray(hwDrawState.sheets) || targetIndex < 0 || targetIndex >= hwDrawState.sheets.length) return;

  cancelHwFloatingText();
  hwDrawState.currentSheetIndex = targetIndex;
  const sheet = hwDrawState.sheets[targetIndex];

  // Apply sheet orientation if different
  if (sheet.orientation && sheet.orientation !== hwDrawState.orientation) {
    applyCanvasOrientationDimensions(sheet.orientation);
  }

  hwDrawState.paperType = sheet.paperType || 'lined';
  hwDrawState.customBgImage = sheet.customBgImage || null;
  hwDrawState.worksheetPdfPage = sheet.worksheetPdfPage || 1;
  hwDrawState.shapes = cloneHwShapesList(sheet.shapes || []);
  hwDrawState.selectedShapeId = null;

  // Update paper style button highlight
  ['blank', 'lined', 'grid'].forEach(p => {
    const btn = document.getElementById(`btn-paper-${p}`);
    if (btn) {
      const isActive = p === hwDrawState.paperType;
      btn.style.background = isActive ? '#2563eb' : 'transparent';
      btn.style.color = isActive ? '#ffffff' : '#cbd5e1';
    }
  });

  renderHwBackgroundLayer();

  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (drawCanvas) {
    const ctx = drawCanvas.getContext('2d');
    ctx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    if (sheet.rasterData) {
      ctx.putImageData(sheet.rasterData, 0, 0);
    }
  }

  renderHwShapesLayer(true);

  if (Array.isArray(sheet.undoStack) && sheet.undoStack.length > 0) {
    hwDrawState.undoStack = sheet.undoStack.slice();
    hwDrawState.redoStack = (sheet.redoStack || []).slice();
  } else {
    hwDrawState.undoStack = [];
    hwDrawState.redoStack = [];
    pushHwUndoState();
  }

  renderHwSheetsNavTabs();
}

function renderHwSheetsNavTabs() {
  const tabsList = document.getElementById('hw-sheets-tabs-list');
  const sheetBadgeEl = document.getElementById('hw-canvas-sheet-badge');
  const prevBtn = document.getElementById('btn-prev-hw-sheet');
  const nextBtn = document.getElementById('btn-next-hw-sheet');

  const total = hwDrawState.sheets.length || 1;
  const currentNum = hwDrawState.currentSheetIndex + 1;

  if (sheetBadgeEl) {
    sheetBadgeEl.innerText = `แผ่นที่ ${currentNum} / ${total}`;
  }
  if (prevBtn) {
    prevBtn.disabled = hwDrawState.currentSheetIndex <= 0;
    prevBtn.style.opacity = hwDrawState.currentSheetIndex <= 0 ? '0.45' : '1';
  }
  if (nextBtn) {
    nextBtn.disabled = hwDrawState.currentSheetIndex >= total - 1;
    nextBtn.style.opacity = hwDrawState.currentSheetIndex >= total - 1 ? '0.45' : '1';
  }

  if (!tabsList) return;
  tabsList.innerHTML = hwDrawState.sheets.map((s, idx) => {
    const isActive = idx === hwDrawState.currentSheetIndex;
    return `
      <button type="button" class="hw-sheet-tab-btn ${isActive ? 'active' : ''}" onclick="switchHwCanvasSheet(${idx})" title="คลิกเพื่อเปิดและแก้ไข แผ่นที่ ${idx + 1}">
        แผ่น ${idx + 1}
      </button>
    `;
  }).join('');
}

function switchHwCanvasSheet(targetIndex) {
  if (targetIndex === hwDrawState.currentSheetIndex) return;
  if (targetIndex < 0 || targetIndex >= hwDrawState.sheets.length) return;

  commitHwFloatingText();
  saveCurrentSheetStateToMemory();
  // Sync current sheet's updated drawing to student files list before switching
  syncSheetToStudentFiles(hwDrawState.currentSheetIndex, () => {
    loadSheetStateFromMemory(targetIndex);
  });
}

function switchToPrevHwSheet() {
  if (hwDrawState.currentSheetIndex > 0) {
    switchHwCanvasSheet(hwDrawState.currentSheetIndex - 1);
  }
}

function switchToNextHwSheet() {
  if (hwDrawState.currentSheetIndex < hwDrawState.sheets.length - 1) {
    switchHwCanvasSheet(hwDrawState.currentSheetIndex + 1);
  }
}

function editHwCanvasSheetById(sheetId, e) {
  if (e) e.stopPropagation();
  const idx = hwDrawState.sheets.findIndex(s => s.id === sheetId);
  if (idx !== -1) {
    openHomeworkDrawingStudio(false, idx);
  } else {
    openHomeworkDrawingStudio(false, 0);
  }
}

function initHwCanvasEvents() {
  if (hwDrawState.initialized) return;
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!drawCanvas) return;

  hwDrawState.initialized = true;

  drawCanvas.addEventListener('touchstart', (e) => {
    if (hwDrawState.tool !== 'pan') {
      e.preventDefault();
    }
  }, { passive: false });

  drawCanvas.addEventListener('touchmove', (e) => {
    if (hwDrawState.tool !== 'pan') {
      e.preventDefault();
    }
  }, { passive: false });

  drawCanvas.addEventListener('pointerdown', handleHwPointerDown);
  drawCanvas.addEventListener('pointermove', handleHwPointerMove);
  drawCanvas.addEventListener('pointerup', handleHwPointerUp);
  drawCanvas.addEventListener('pointercancel', handleHwPointerUp);
  drawCanvas.addEventListener('pointerleave', handleHwPointerUp);
}

let hwPenOnlyToastTimer = null;
function showHwPenOnlyToast() {
  const toast = document.getElementById('hw-pen-only-toast');
  if (!toast) return;
  toast.style.display = 'inline-flex';
  if (hwPenOnlyToastTimer) clearTimeout(hwPenOnlyToastTimer);
  hwPenOnlyToastTimer = setTimeout(() => {
    toast.style.display = 'none';
  }, 2200);
}

function toggleFlowchartMenuBar() {
  const bar = document.getElementById('hw-flowchart-menubar');
  const btn = document.getElementById('btn-toggle-flowchart-menu');
  const caret = document.getElementById('fc-menu-caret');
  if (!bar) return;

  const isHidden = bar.style.display === 'none';
  bar.style.display = isHidden ? 'flex' : 'none';
  if (btn) btn.classList.toggle('active', isHidden);
  if (caret) caret.className = isHidden ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
}

function getHwCanvasCoords(e) {
  const drawCanvas = document.getElementById('hw-draw-canvas');
  const rect = drawCanvas.getBoundingClientRect();
  const scaleX = drawCanvas.width / rect.width;
  const scaleY = drawCanvas.height / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

// Vector Flowchart Shape Hit-Testing & Handle Detection
function getHwShapeBounds(shape) {
  const minX = Math.min(shape.x1, shape.x2);
  const minY = Math.min(shape.y1, shape.y2);
  const maxX = Math.max(shape.x1, shape.x2);
  const maxY = Math.max(shape.y1, shape.y2);
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(10, maxX - minX),
    height: Math.max(10, maxY - minY),
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2
  };
}

function getHwShapeHandles(shape) {
  if (!shape) return [];
  if (shape.type === 'line' || shape.type === 'arrow') {
    return [
      { id: 'p1', x: shape.x1, y: shape.y1 },
      { id: 'p2', x: shape.x2, y: shape.y2 }
    ];
  }
  const b = getHwShapeBounds(shape);
  return [
    { id: 'nw', x: b.minX, y: b.minY },
    { id: 'n',  x: b.cx,   y: b.minY },
    { id: 'ne', x: b.maxX, y: b.minY },
    { id: 'e',  x: b.maxX, y: b.cy },
    { id: 'se', x: b.maxX, y: b.maxY },
    { id: 's',  x: b.cx,   y: b.maxY },
    { id: 'sw', x: b.minX, y: b.maxY },
    { id: 'w',  x: b.minX, y: b.cy }
  ];
}

function findHwShapeHandleAtPoint(shape, x, y) {
  if (!shape) return null;
  const handles = getHwShapeHandles(shape);
  const hitRadius = 16;
  for (let i = 0; i < handles.length; i++) {
    const h = handles[i];
    if (Math.hypot(x - h.x, y - h.y) <= hitRadius) {
      return h.id;
    }
  }
  return null;
}

function distancePointToSegment(px, py, x1, y1, x2, y2) {
  const A = px - x1;
  const B = py - y1;
  const C = x2 - x1;
  const D = y2 - y1;
  const dot = A * C + B * D;
  const lenSq = C * C + D * D;
  let param = -1;
  if (lenSq !== 0) param = dot / lenSq;
  let xx, yy;
  if (param < 0) {
    xx = x1;
    yy = y1;
  } else if (param > 1) {
    xx = x2;
    yy = y2;
  } else {
    xx = x1 + param * C;
    yy = y1 + param * D;
  }
  return Math.hypot(px - xx, py - yy);
}

function findHwShapeAtPoint(x, y) {
  // Search top-most shape first
  for (let i = hwDrawState.shapes.length - 1; i >= 0; i--) {
    const s = hwDrawState.shapes[i];
    if (s.type === 'line' || s.type === 'arrow') {
      if (distancePointToSegment(x, y, s.x1, s.y1, s.x2, s.y2) <= 14) {
        return s;
      }
    } else {
      const b = getHwShapeBounds(s);
      const pad = 6;
      if (x >= b.minX - pad && x <= b.maxX + pad && y >= b.minY - pad && y <= b.maxY + pad) {
        return s;
      }
    }
  }
  return null;
}

function handleHwPointerDown(e) {
  if (hwDrawState.tool === 'pan') return;
  if (e.button !== undefined && e.button !== 0) return;

  // Reject finger/palm touch on the paper canvas while allowing Apple Pencil/Stylus ('pen') and PC testing ('mouse')
  if (e.pointerType === 'touch') {
    showHwPenOnlyToast();
    return;
  }

  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!drawCanvas) return;
  const ctx = drawCanvas.getContext('2d');
  const pt = getHwCanvasCoords(e);

  const tool = hwDrawState.tool;

  // 1. Check if user is in 'select' mode OR any Flowchart shape tool and tapped an existing Flowchart shape or handle!
  if (tool === 'select' || FLOWCHART_SHAPE_TOOLS.includes(tool)) {
    const currentlySelected = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
    if (currentlySelected) {
      const handleId = findHwShapeHandleAtPoint(currentlySelected, pt.x, pt.y);
      if (handleId) {
        try { drawCanvas.setPointerCapture(e.pointerId); } catch (err) {}
        hwDrawState.activePointerId = e.pointerId;
        hwDrawState.isDrawing = true;
        hwDrawState.shapeInteraction = {
          mode: 'resize',
          shapeId: currentlySelected.id,
          handle: handleId,
          origShape: { ...currentlySelected },
          startX: pt.x,
          startY: pt.y
        };
        return;
      }
    }

    const hitShape = findHwShapeAtPoint(pt.x, pt.y);
    if (hitShape) {
      try { drawCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      hwDrawState.activePointerId = e.pointerId;
      hwDrawState.isDrawing = true;
      hwDrawState.selectedShapeId = hitShape.id;
      hwDrawState.shapeInteraction = {
        mode: 'move',
        shapeId: hitShape.id,
        origShape: { ...hitShape },
        startX: pt.x,
        startY: pt.y
      };
      renderHwShapesLayer(true);
      return;
    }

    if (tool === 'select') {
      // Tapped empty space in select mode -> deselect shape
      hwDrawState.selectedShapeId = null;
      renderHwShapesLayer(true);
      return;
    }
  }

  // 2. Text tool
  if (tool === 'text') {
    hwDrawState.editingShapeTextId = null;
    openHwFloatingTextEditor(pt.x, pt.y);
    return;
  }

  // 3. Paint Bucket tool (Fills inside a Flowchart shape if tapped inside one, or flood-fills raster canvas!)
  if (tool === 'bucket') {
    const hitShape = findHwShapeAtPoint(pt.x, pt.y);
    if (hitShape && hitShape.type !== 'line' && hitShape.type !== 'arrow') {
      hitShape.isFilled = true;
      hitShape.fillColor = hwDrawState.color;
      hwDrawState.selectedShapeId = hitShape.id;
      renderHwShapesLayer(true);
      pushHwUndoState();
      return;
    }
    performHwFloodFill(Math.round(pt.x), Math.round(pt.y), hwDrawState.color);
    hwDrawState.hasInkOnCurrentSheet = true;
    pushHwUndoState();
    return;
  }

  try {
    drawCanvas.setPointerCapture(e.pointerId);
  } catch (err) {}

  hwDrawState.activePointerId = e.pointerId;
  hwDrawState.isDrawing = true;
  hwDrawState.hasInkOnCurrentSheet = true;
  hwDrawState.startX = pt.x;
  hwDrawState.startY = pt.y;
  hwDrawState.lastX = pt.x;
  hwDrawState.lastY = pt.y;
  hwDrawState.points = [{ x: pt.x, y: pt.y }];

  // 4. Creating a new vector Flowchart shape
  if (FLOWCHART_SHAPE_TOOLS.includes(tool)) {
    const isFilled = document.getElementById('hw-shape-fill-toggle')?.checked || false;
    const newShape = {
      id: `fc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: tool,
      x1: pt.x,
      y1: pt.y,
      x2: pt.x,
      y2: pt.y,
      color: hwDrawState.color,
      fillColor: hwDrawState.color,
      strokeSize: hwDrawState.strokeSize,
      isFilled: isFilled,
      text: '',
      textSize: 22
    };
    hwDrawState.shapes.push(newShape);
    hwDrawState.selectedShapeId = newShape.id;
    hwDrawState.shapeInteraction = {
      mode: 'create',
      shapeId: newShape.id,
      startX: pt.x,
      startY: pt.y
    };
    renderHwShapesLayer(true);
    return;
  }

  // 5. Freehand Pen / Brush / Highlighter / Eraser
  hwDrawState.selectedShapeId = null;
  renderHwShapesLayer(true);
  hwDrawState.dragSnapshot = ctx.getImageData(0, 0, drawCanvas.width, drawCanvas.height);

  if (['pen', 'brush', 'highlighter', 'eraser'].includes(tool)) {
    drawHwFreehandSegment(ctx, pt.x, pt.y, pt.x + 0.1, pt.y + 0.1);
  }
}

function handleHwPointerMove(e) {
  if (!hwDrawState.isDrawing || hwDrawState.tool === 'pan') return;
  if (e.pointerType === 'touch' || (hwDrawState.activePointerId !== undefined && e.pointerId !== hwDrawState.activePointerId)) {
    return;
  }

  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!drawCanvas) return;
  const ctx = drawCanvas.getContext('2d');
  const pt = getHwCanvasCoords(e);

  // Handle interactive Flowchart shape create / move / resize
  if (hwDrawState.shapeInteraction) {
    const inter = hwDrawState.shapeInteraction;
    const shape = hwDrawState.shapes.find(s => s.id === inter.shapeId);
    if (!shape) return;

    if (inter.mode === 'create') {
      shape.x2 = pt.x;
      shape.y2 = pt.y;
    } else if (inter.mode === 'move') {
      const dx = pt.x - inter.startX;
      const dy = pt.y - inter.startY;
      shape.x1 = inter.origShape.x1 + dx;
      shape.y1 = inter.origShape.y1 + dy;
      shape.x2 = inter.origShape.x2 + dx;
      shape.y2 = inter.origShape.y2 + dy;
    } else if (inter.mode === 'resize') {
      const h = inter.handle;
      if (shape.type === 'line' || shape.type === 'arrow') {
        if (h === 'p1') {
          shape.x1 = pt.x;
          shape.y1 = pt.y;
        } else if (h === 'p2') {
          shape.x2 = pt.x;
          shape.y2 = pt.y;
        }
      } else {
        const b = getHwShapeBounds(inter.origShape);
        let minX = b.minX;
        let minY = b.minY;
        let maxX = b.maxX;
        let maxY = b.maxY;

        if (h.includes('w')) minX = Math.min(pt.x, maxX - 24);
        if (h.includes('e')) maxX = Math.max(pt.x, minX + 24);
        if (h.includes('n')) minY = Math.min(pt.y, maxY - 24);
        if (h.includes('s')) maxY = Math.max(pt.y, minY + 24);

        shape.x1 = minX;
        shape.y1 = minY;
        shape.x2 = maxX;
        shape.y2 = maxY;
      }
    }

    hwDrawState.lastX = pt.x;
    hwDrawState.lastY = pt.y;
    renderHwShapesLayer(true);
    return;
  }

  const tool = hwDrawState.tool;

  if (tool === 'pen' || tool === 'brush' || tool === 'eraser') {
    hwDrawState.points.push(pt);
    const pts = hwDrawState.points;
    ctx.save();
    configureHwBrushContext(ctx, tool);

    if (pts.length < 3) {
      ctx.beginPath();
      ctx.moveTo(hwDrawState.lastX, hwDrawState.lastY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      const len = pts.length;
      const mid1 = {
        x: (pts[len - 3].x + pts[len - 2].x) / 2,
        y: (pts[len - 3].y + pts[len - 2].y) / 2
      };
      const mid2 = {
        x: (pts[len - 2].x + pts[len - 1].x) / 2,
        y: (pts[len - 2].y + pts[len - 1].y) / 2
      };
      ctx.beginPath();
      ctx.moveTo(mid1.x, mid1.y);
      ctx.quadraticCurveTo(pts[len - 2].x, pts[len - 2].y, mid2.x, mid2.y);
      ctx.stroke();
    }
    ctx.restore();
    hwDrawState.lastX = pt.x;
    hwDrawState.lastY = pt.y;
  } else if (tool === 'highlighter') {
    hwDrawState.points.push(pt);
    if (hwDrawState.dragSnapshot) {
      ctx.putImageData(hwDrawState.dragSnapshot, 0, 0);
    }
    ctx.save();
    configureHwBrushContext(ctx, 'highlighter');
    ctx.beginPath();
    const pts = hwDrawState.points;
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
    ctx.restore();
  }
}

function handleHwPointerUp(e) {
  if (!hwDrawState.isDrawing) return;
  if (hwDrawState.activePointerId !== undefined && e && e.pointerId !== undefined && e.pointerId !== hwDrawState.activePointerId) {
    return;
  }

  const inter = hwDrawState.shapeInteraction;
  hwDrawState.isDrawing = false;
  hwDrawState.activePointerId = undefined;
  hwDrawState.points = [];
  hwDrawState.dragSnapshot = null;
  hwDrawState.shapeInteraction = null;

  if (inter) {
    const shape = hwDrawState.shapes.find(s => s.id === inter.shapeId);
    if (shape && inter.mode === 'create') {
      const dist = Math.hypot(shape.x2 - shape.x1, shape.y2 - shape.y1);
      // If user just tapped without dragging, give the Flowchart shape a clean default size!
      if (dist < 14) {
        if (shape.type === 'line' || shape.type === 'arrow') {
          shape.x2 = shape.x1 + 110;
          shape.y2 = shape.y1;
        } else if (shape.type === 'circle') {
          shape.x1 -= 28;
          shape.y1 -= 28;
          shape.x2 = shape.x1 + 56;
          shape.y2 = shape.y1 + 56;
        } else {
          shape.x1 -= 85;
          shape.y1 -= 38;
          shape.x2 = shape.x1 + 170;
          shape.y2 = shape.y1 + 76;
        }
      }
      renderHwShapesLayer(true);
      pushHwUndoState();

      // Auto-text inside Flowchart shape if checkbox is checked
      const autoText = document.getElementById('hw-shape-auto-text-toggle')?.checked || false;
      if (autoText && shape.type !== 'line' && shape.type !== 'arrow') {
        editSelectedHwShapeText();
      }
      return;
    }
    renderHwShapesLayer(true);
    pushHwUndoState();
    return;
  }

  pushHwUndoState();
}

// Render All Vector Flowchart Shapes & Selection Handles on #hw-shape-canvas
function renderHwShapesLayer(showSelection = true) {
  const shapeCanvas = document.getElementById('hw-shape-canvas');
  if (!shapeCanvas) return;
  const ctx = shapeCanvas.getContext('2d');
  ctx.clearRect(0, 0, shapeCanvas.width, shapeCanvas.height);

  hwDrawState.shapes.forEach(shape => {
    drawHwVectorShapeObject(ctx, shape);
  });

  if (!showSelection || !hwDrawState.selectedShapeId) {
    return;
  }

  const selShape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
  if (!selShape) {
    return;
  }

  // Draw Selection Outline & Drag Handles
  ctx.save();
  if (selShape.type !== 'line' && selShape.type !== 'arrow') {
    const b = getHwShapeBounds(selShape);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(b.minX - 4, b.minY - 4, b.width + 8, b.height + 8);
    ctx.setLineDash([]);
  }

  const handles = getHwShapeHandles(selShape);
  handles.forEach(h => {
    ctx.beginPath();
    ctx.arc(h.x, h.y, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#2563eb';
    ctx.stroke();
  });
  ctx.restore();
}

// Selected Flowchart Shape Actions (Nudge Left/Right/Up/Down, Edit Text, Duplicate, Delete)
function nudgeSelectedHwShape(dx, dy) {
  const shape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
  if (!shape) return;
  shape.x1 += dx;
  shape.x2 += dx;
  shape.y1 += dy;
  shape.y2 += dy;
  renderHwShapesLayer(true);
  pushHwUndoState();
}

function editSelectedHwShapeText() {
  const shape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
  if (!shape) return;
  const b = getHwShapeBounds(shape);
  hwDrawState.editingShapeTextId = shape.id;
  openHwFloatingTextEditor(b.minX + 10, b.minY + 10, shape.text || '', shape.textSize || 22, true);
}

function duplicateSelectedHwShape() {
  const shape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
  if (!shape) return;
  const copy = {
    ...shape,
    id: `fc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    x1: shape.x1 + 28,
    y1: shape.y1 + 28,
    x2: shape.x2 + 28,
    y2: shape.y2 + 28
  };
  hwDrawState.shapes.push(copy);
  hwDrawState.selectedShapeId = copy.id;
  renderHwShapesLayer(true);
  pushHwUndoState();
}

function deleteSelectedHwShape() {
  if (!hwDrawState.selectedShapeId) return;
  hwDrawState.shapes = hwDrawState.shapes.filter(s => s.id !== hwDrawState.selectedShapeId);
  hwDrawState.selectedShapeId = null;
  renderHwShapesLayer(true);
  pushHwUndoState();
}

function toggleSelectedShapeFill(isChecked) {
  const shape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
  if (shape) {
    shape.isFilled = isChecked;
    renderHwShapesLayer(true);
    pushHwUndoState();
  }
}

function configureHwBrushContext(ctx, tool) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1.0;
  ctx.shadowBlur = 0;

  if (tool === 'pen') {
    ctx.strokeStyle = hwDrawState.color;
    ctx.lineWidth = hwDrawState.strokeSize;
  } else if (tool === 'brush') {
    ctx.strokeStyle = hwDrawState.color;
    ctx.lineWidth = Math.max(4, hwDrawState.strokeSize * 1.6);
    ctx.shadowColor = hwDrawState.color;
    ctx.shadowBlur = 2;
  } else if (tool === 'highlighter') {
    ctx.strokeStyle = hwDrawState.color;
    ctx.lineWidth = Math.max(14, hwDrawState.strokeSize * 3.2);
    ctx.globalAlpha = 0.35;
    ctx.lineCap = 'square';
  } else if (tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = Math.max(12, hwDrawState.strokeSize * 2.8);
  }
}

function drawHwFreehandSegment(ctx, x1, y1, x2, y2) {
  ctx.save();
  configureHwBrushContext(ctx, hwDrawState.tool);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function fillAndStrokeCurrentPath(ctx, isFilled, fillColor) {
  if (isFilled) {
    ctx.save();
    ctx.fillStyle = fillColor || ctx.strokeStyle;
    ctx.globalAlpha = 0.18;
    ctx.fill();
    ctx.restore();
  }
  ctx.stroke();
}

function drawHwVectorShapeObject(ctx, shape) {
  const shapeType = shape.type;
  const x1 = shape.x1;
  const y1 = shape.y1;
  const x2 = shape.x2;
  const y2 = shape.y2;
  const isFilled = Boolean(shape.isFilled);
  const strokeColor = shape.color || '#0f172a';
  const fillColor = shape.fillColor || strokeColor;
  const strokeSize = Math.max(2, shape.strokeSize || 4);

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineWidth = strokeSize;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const rx = Math.min(x1, x2);
  const ry = Math.min(y1, y2);
  const rw = Math.max(2, Math.abs(x2 - x1));
  const rh = Math.max(2, Math.abs(y2 - y1));
  const cx = rx + rw / 2;
  const cy = ry + rh / 2;

  ctx.beginPath();
  if (shapeType === 'line') {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  } else if (shapeType === 'arrow') {
    const headLen = Math.max(13, strokeSize * 3.5);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  } else if (shapeType === 'rect') {
    ctx.rect(rx, ry, rw, rh);
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-terminator') {
    const r = Math.min(rw, rh) / 2;
    ctx.moveTo(rx + r, ry);
    ctx.lineTo(rx + rw - r, ry);
    ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + r);
    ctx.lineTo(rx + rw, ry + rh - r);
    ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - r, ry + rh);
    ctx.lineTo(rx + r, ry + rh);
    ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - r);
    ctx.lineTo(rx, ry + r);
    ctx.quadraticCurveTo(rx, ry, rx + r, ry);
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-io') {
    const slant = Math.min(rw * 0.22, 36);
    ctx.moveTo(rx + slant, ry);
    ctx.lineTo(rx + rw, ry);
    ctx.lineTo(rx + rw - slant, ry + rh);
    ctx.lineTo(rx, ry + rh);
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'diamond') {
    ctx.moveTo(cx, ry);
    ctx.lineTo(rx + rw, cy);
    ctx.lineTo(cx, ry + rh);
    ctx.lineTo(rx, cy);
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-manual-input') {
    const drop = Math.min(rh * 0.3, 28);
    ctx.moveTo(rx, ry + drop);
    ctx.lineTo(rx + rw, ry);
    ctx.lineTo(rx + rw, ry + rh);
    ctx.lineTo(rx, ry + rh);
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-display') {
    const leftTip = Math.min(rw * 0.25, 38);
    const rightCurve = Math.min(rw * 0.22, 32);
    ctx.moveTo(rx + leftTip, ry);
    ctx.lineTo(rx + rw - rightCurve, ry);
    ctx.quadraticCurveTo(rx + rw + rightCurve * 0.35, cy, rx + rw - rightCurve, ry + rh);
    ctx.lineTo(rx + leftTip, ry + rh);
    ctx.lineTo(rx, cy);
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-document') {
    const waveH = Math.min(rh * 0.18, 22);
    const baseH = ry + rh - waveH;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + rw, ry);
    ctx.lineTo(rx + rw, baseH);
    ctx.bezierCurveTo(
      rx + rw * 0.72, baseH + waveH * 1.9,
      rx + rw * 0.28, baseH - waveH * 1.3,
      rx, baseH + waveH * 0.3
    );
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-subroutine') {
    const inset = Math.max(10, Math.min(rw * 0.14, 26));
    ctx.rect(rx, ry, rw, rh);
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
    ctx.beginPath();
    ctx.moveTo(rx + inset, ry);
    ctx.lineTo(rx + inset, ry + rh);
    ctx.moveTo(rx + rw - inset, ry);
    ctx.lineTo(rx + rw - inset, ry + rh);
    ctx.stroke();
  } else if (shapeType === 'circle') {
    ctx.ellipse(cx, cy, Math.max(1, rw / 2), Math.max(1, rh / 2), 0, 0, Math.PI * 2);
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  } else if (shapeType === 'fc-offpage') {
    const shoulderY = ry + rh * 0.62;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + rw, ry);
    ctx.lineTo(rx + rw, shoulderY);
    ctx.lineTo(cx, ry + rh);
    ctx.lineTo(rx, shoulderY);
    ctx.closePath();
    fillAndStrokeCurrentPath(ctx, isFilled, fillColor);
  }

  // Render centered text label bound to this Flowchart shape (moves with the shape!)
  if (shape.text && shape.text.trim()) {
    const fontSize = shape.textSize || 22;
    ctx.font = `700 ${fontSize}px 'Sarabun', sans-serif`;
    ctx.fillStyle = strokeColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = shape.text.split('\n');
    const lineH = Math.round(fontSize * 1.3);
    const totalH = lines.length * lineH;
    const startTextY = cy - totalH / 2 + lineH / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, cx, startTextY + idx * lineH);
    });
  }

  ctx.restore();
}

// Fast Scanline Flood Fill (Paint Bucket Tool for Raster Canvas)
function performHwFloodFill(startX, startY, fillHexColor) {
  const drawCanvas = document.getElementById('hw-draw-canvas');
  const bgCanvas = document.getElementById('hw-bg-canvas');
  if (!drawCanvas || !bgCanvas) return;

  const width = drawCanvas.width;
  const height = drawCanvas.height;
  if (startX < 0 || startX >= width || startY < 0 || startY >= height) return;

  const fillRGB = hexToRgbObj(fillHexColor);
  if (!fillRGB) return;

  const refCanvas = document.createElement('canvas');
  refCanvas.width = width;
  refCanvas.height = height;
  const refCtx = refCanvas.getContext('2d');

  if (hwDrawState.paperType === 'custom') {
    refCtx.drawImage(bgCanvas, 0, 0);
  } else {
    refCtx.fillStyle = '#ffffff';
    refCtx.fillRect(0, 0, width, height);
  }
  refCtx.drawImage(drawCanvas, 0, 0);

  const refData = refCtx.getImageData(0, 0, width, height).data;
  const drawCtx = drawCanvas.getContext('2d');
  const drawImgData = drawCtx.getImageData(0, 0, width, height);
  const outData = drawImgData.data;

  const startIdx = (startY * width + startX) * 4;
  const targetR = refData[startIdx];
  const targetG = refData[startIdx + 1];
  const targetB = refData[startIdx + 2];

  if (
    Math.abs(targetR - fillRGB.r) <= 10 &&
    Math.abs(targetG - fillRGB.g) <= 10 &&
    Math.abs(targetB - fillRGB.b) <= 10 &&
    outData[startIdx + 3] > 200
  ) {
    return;
  }

  const tolerance = 38;
  const visited = new Uint8Array(width * height);
  const stack = [startX, startY];

  function matchesTarget(pixelPos) {
    const idx = pixelPos * 4;
    return (
      Math.abs(refData[idx] - targetR) <= tolerance &&
      Math.abs(refData[idx + 1] - targetG) <= tolerance &&
      Math.abs(refData[idx + 2] - targetB) <= tolerance
    );
  }

  while (stack.length > 0) {
    const y = stack.pop();
    const x = stack.pop();
    let currX = x;

    while (currX >= 0 && !visited[y * width + currX] && matchesTarget(y * width + currX)) {
      currX--;
    }
    currX++;

    let spanAbove = false;
    let spanBelow = false;

    while (currX < width && !visited[y * width + currX] && matchesTarget(y * width + currX)) {
      const pos = y * width + currX;
      visited[pos] = 1;
      const outIdx = pos * 4;
      outData[outIdx] = fillRGB.r;
      outData[outIdx + 1] = fillRGB.g;
      outData[outIdx + 2] = fillRGB.b;
      outData[outIdx + 3] = 255;

      if (y > 0) {
        const abovePos = (y - 1) * width + currX;
        const aboveMatch = !visited[abovePos] && matchesTarget(abovePos);
        if (!spanAbove && aboveMatch) {
          stack.push(currX, y - 1);
          spanAbove = true;
        } else if (spanAbove && !aboveMatch) {
          spanAbove = false;
        }
      }

      if (y < height - 1) {
        const belowPos = (y + 1) * width + currX;
        const belowMatch = !visited[belowPos] && matchesTarget(belowPos);
        if (!spanBelow && belowMatch) {
          stack.push(currX, y + 1);
          spanBelow = true;
        } else if (spanBelow && !belowMatch) {
          spanBelow = false;
        }
      }
      currX++;
    }
  }

  drawCtx.putImageData(drawImgData, 0, 0);
}

function hexToRgbObj(hex) {
  const clean = (hex || '#000000').replace('#', '');
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16)
    };
  }
  const num = parseInt(clean, 16);
  if (isNaN(num)) return { r: 0, g: 0, b: 0 };
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

// Floating Text Tool on Canvas (Supports free text OR text bound inside a Flowchart shape)
function openHwFloatingTextEditor(canvasX, canvasY, initialText = '', initialSize = 26, isShapeBound = false) {
  const box = document.getElementById('hw-floating-text-box');
  const input = document.getElementById('hw-floating-text-input');
  const titleEl = document.getElementById('hw-floating-text-title');
  const sizeSelect = document.getElementById('hw-floating-text-size');
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!box || !input || !drawCanvas) return;

  if (!isShapeBound) {
    hwDrawState.editingShapeTextId = null;
  }

  if (titleEl) {
    titleEl.innerHTML = isShapeBound
      ? `<i class="fa-solid fa-diagram-project" style="color:#4f46e5;"></i> ข้อความในรูปทรง Flowchart (ขยับตามรูปทรง)`
      : `<i class="fa-solid fa-font" style="color:#2563eb;"></i> พิมพ์ข้อความลงบนกระดาน`;
  }

  hwDrawState.pendingTextX = Math.min(Math.max(20, canvasX), drawCanvas.width - 250);
  hwDrawState.pendingTextY = Math.min(Math.max(20, canvasY), drawCanvas.height - 130);

  box.style.left = `${hwDrawState.pendingTextX}px`;
  box.style.top = `${hwDrawState.pendingTextY}px`;
  box.style.display = 'flex';
  input.style.color = hwDrawState.color;
  input.value = initialText || '';
  if (sizeSelect && initialSize) {
    sizeSelect.value = String(initialSize);
  }
  setTimeout(() => input.focus(), 50);
}

function cancelHwFloatingText() {
  const box = document.getElementById('hw-floating-text-box');
  const input = document.getElementById('hw-floating-text-input');
  if (box) box.style.display = 'none';
  if (input) input.value = '';
  hwDrawState.editingShapeTextId = null;
}

function commitHwFloatingText() {
  const box = document.getElementById('hw-floating-text-box');
  const input = document.getElementById('hw-floating-text-input');
  const sizeSelect = document.getElementById('hw-floating-text-size');
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!input || !drawCanvas) return;
  if (box && box.style.display === 'none') return;

  const text = input.value.trim();
  const fontSize = parseInt(sizeSelect?.value || '26', 10);

  // If editing text inside a vector Flowchart shape, bind the text to that shape!
  if (hwDrawState.editingShapeTextId) {
    const shape = hwDrawState.shapes.find(s => s.id === hwDrawState.editingShapeTextId);
    if (shape) {
      shape.text = text;
      shape.textSize = fontSize;
      renderHwShapesLayer(true);
      pushHwUndoState();
    }
    cancelHwFloatingText();
    return;
  }

  if (!text) {
    cancelHwFloatingText();
    return;
  }

  const ctx = drawCanvas.getContext('2d');
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = `700 ${fontSize}px 'Sarabun', sans-serif`;
  ctx.fillStyle = hwDrawState.color;
  ctx.textBaseline = 'top';

  const lines = text.split('\n');
  const lineHeight = Math.round(fontSize * 1.35);
  lines.forEach((line, idx) => {
    ctx.fillText(line, hwDrawState.pendingTextX, hwDrawState.pendingTextY + idx * lineHeight);
  });
  ctx.restore();

  hwDrawState.hasInkOnCurrentSheet = true;
  pushHwUndoState();
  cancelHwFloatingText();
}

// Tool, Color, Size & Paper Controls
function selectHwDrawTool(toolName) {
  hwDrawState.tool = toolName;
  document.querySelectorAll('#modal-homework-canvas .draw-tool-btn[data-tool], #modal-homework-canvas .fc-shape-btn[data-tool]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tool') === toolName);
  });

  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (drawCanvas) {
    drawCanvas.classList.toggle('pan-mode', toolName === 'pan');
    drawCanvas.style.cursor = toolName === 'select' ? 'move' : (toolName === 'pan' ? 'grab' : 'crosshair');
  }

  if (toolName !== 'text') {
    cancelHwFloatingText();
  }
}

function selectHwDrawColor(colorHex, swatchBtn) {
  hwDrawState.color = colorHex;
  document.querySelectorAll('#hw-color-palette-group .draw-color-swatch').forEach(btn => {
    btn.classList.toggle('active', btn === swatchBtn || btn.getAttribute('data-color') === colorHex);
  });
  const picker = document.getElementById('hw-custom-color-picker');
  if (picker && colorHex.startsWith('#') && colorHex.length === 7) {
    picker.value = colorHex;
  }
  const textInput = document.getElementById('hw-floating-text-input');
  if (textInput) {
    textInput.style.color = colorHex;
  }

  // If a Flowchart shape is currently selected, update its color immediately!
  if (hwDrawState.selectedShapeId) {
    const selShape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
    if (selShape) {
      selShape.color = colorHex;
      selShape.fillColor = colorHex;
      renderHwShapesLayer(true);
      pushHwUndoState();
    }
  }

  if (hwDrawState.tool === 'eraser' || hwDrawState.tool === 'pan') {
    selectHwDrawTool('pen');
  }
}

function updateHwStrokeSizeLabel(val) {
  hwDrawState.strokeSize = parseInt(val, 10) || 4;
  const label = document.getElementById('hw-stroke-size-val');
  if (label) label.innerText = `${hwDrawState.strokeSize}px`;

  if (hwDrawState.selectedShapeId) {
    const selShape = hwDrawState.shapes.find(s => s.id === hwDrawState.selectedShapeId);
    if (selShape) {
      selShape.strokeSize = hwDrawState.strokeSize;
      renderHwShapesLayer(true);
    }
  }
}

function setHwCanvasPaper(paperType) {
  hwDrawState.paperType = paperType;
  if (paperType !== 'custom') {
    hwDrawState.customBgImage = null;
  }

  ['blank', 'lined', 'grid'].forEach(p => {
    const btn = document.getElementById(`btn-paper-${p}`);
    if (btn) {
      const isActive = p === paperType;
      btn.style.background = isActive ? '#2563eb' : 'transparent';
      btn.style.color = isActive ? '#ffffff' : '#cbd5e1';
    }
  });

  renderHwBackgroundLayer();
  saveCurrentSheetStateToMemory();
}

function renderHwBackgroundLayer() {
  const bgCanvas = document.getElementById('hw-bg-canvas');
  if (!bgCanvas) return;
  const ctx = bgCanvas.getContext('2d');
  const w = bgCanvas.width;
  const h = bgCanvas.height;

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  if (hwDrawState.paperType === 'custom' && hwDrawState.customBgImage) {
    const img = hwDrawState.customBgImage;
    const scale = Math.min(w / img.width, h / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const offsetX = (w - drawW) / 2;
    const offsetY = (h - drawH) / 2;
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  } else if (hwDrawState.paperType === 'lined') {
    const lineSpacing = 38;
    const topMargin = 64;

    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, topMargin);
    ctx.lineTo(w, topMargin);
    ctx.moveTo(0, topMargin + 4);
    ctx.lineTo(w, topMargin + 4);
    ctx.stroke();

    ctx.strokeStyle = '#dbeafe';
    ctx.lineWidth = 1;
    for (let y = topMargin + lineSpacing; y < h - 20; y += lineSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#fecaca';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(72, 0);
    ctx.lineTo(72, h);
    ctx.stroke();
  } else if (hwDrawState.paperType === 'grid') {
    const gridSize = 30;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let x = gridSize; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = gridSize; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function applyCanvasOrientationDimensions(targetOrientation) {
  const stage = document.getElementById('hw-canvas-stage');
  const bgCanvas = document.getElementById('hw-bg-canvas');
  const drawCanvas = document.getElementById('hw-draw-canvas');
  const shapeCanvas = document.getElementById('hw-shape-canvas');
  const label = document.getElementById('hw-orientation-label');
  if (!stage || !bgCanvas || !drawCanvas) return;

  if (targetOrientation === 'portrait') {
    hwDrawState.orientation = 'portrait';
    stage.style.width = '820px';
    stage.style.height = '1140px';
    bgCanvas.width = 820;
    bgCanvas.height = 1140;
    drawCanvas.width = 820;
    drawCanvas.height = 1140;
    if (shapeCanvas) {
      shapeCanvas.width = 820;
      shapeCanvas.height = 1140;
    }
    if (label) label.innerText = 'แนวตั้ง (A4)';
  } else {
    hwDrawState.orientation = 'landscape';
    stage.style.width = '1100px';
    stage.style.height = '780px';
    bgCanvas.width = 1100;
    bgCanvas.height = 780;
    drawCanvas.width = 1100;
    drawCanvas.height = 780;
    if (shapeCanvas) {
      shapeCanvas.width = 1100;
      shapeCanvas.height = 780;
    }
    if (label) label.innerText = 'แนวนอน';
  }
}

function toggleHwCanvasOrientation() {
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!drawCanvas) return;

  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = drawCanvas.width;
  tempCanvas.height = drawCanvas.height;
  tempCanvas.getContext('2d').drawImage(drawCanvas, 0, 0);

  const nextOrient = hwDrawState.orientation === 'landscape' ? 'portrait' : 'landscape';
  applyCanvasOrientationDimensions(nextOrient);

  renderHwBackgroundLayer();
  drawCanvas.getContext('2d').drawImage(tempCanvas, 0, 0);
  renderHwShapesLayer(true);
  hwDrawState.undoStack = [];
  hwDrawState.redoStack = [];
  pushHwUndoState();
  saveCurrentSheetStateToMemory();
  applyHwCanvasZoom();
}

// Teacher Worksheet & Custom Background Image Loader
async function loadTeacherWorksheetToCanvas() {
  const hwId = document.getElementById('submit-hw-id')?.value;
  const hw = hwId ? homeworkData[hwId] : null;
  if (!hw) return;

  let fileUrl = null;
  if (hw.pdfs && Array.isArray(hw.pdfs) && hw.pdfs.length > 0 && hw.pdfs[0].url) {
    fileUrl = hw.pdfs[0].url;
  } else if (hw.imageUrl) {
    fileUrl = hw.imageUrl;
  }

  if (!fileUrl) {
    showPopupWarning("ไม่พบไฟล์ใบงาน", "การบ้านชิ้นนี้ไม่มีไฟล์รูปภาพหรือ PDF แนบจากครูผู้สอน");
    return;
  }

  fileUrl = fileUrl.replace(/^http:\/\//i, 'https://');
  const isPdf = fileUrl.includes('application/pdf') || fileUrl.includes('.pdf') || fileUrl.toLowerCase().includes('pdf');

  if (isPdf && typeof window.pdfjsLib !== 'undefined') {
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      let loadingTask;
      if (fileUrl.startsWith('data:application/pdf')) {
        const pdfBytes = convertDataURIToBinary(fileUrl);
        loadingTask = window.pdfjsLib.getDocument({ data: pdfBytes });
      } else {
        loadingTask = window.pdfjsLib.getDocument(fileUrl);
      }
      const pdfDoc = await loadingTask.promise;
      hwDrawState.worksheetPdfDoc = pdfDoc;
      hwDrawState.worksheetPdfPage = 1;
      hwDrawState.worksheetPdfTotal = pdfDoc.numPages;

      const pager = document.getElementById('hw-worksheet-pdf-pager');
      if (pager) {
        pager.style.display = pdfDoc.numPages > 1 ? 'inline-flex' : 'none';
      }
      await renderWorksheetPdfPageToBg(1);
    } catch (err) {
      console.error("Failed to render teacher PDF onto canvas:", err);
      showPopupWarning("โหลด PDF ไม่สำเร็จ", "ไม่สามารถดึงหน้า PDF มาเป็นพื้นหลังได้ กรุณาแคปหน้าจอใบงานแล้วกดปุ่ม 'นำเข้ารูปพื้นหลัง'");
    }
  } else {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      hwDrawState.customBgImage = img;
      if ((img.height > img.width && hwDrawState.orientation === 'landscape') ||
          (img.width > img.height && hwDrawState.orientation === 'portrait')) {
        toggleHwCanvasOrientation();
      }
      setHwCanvasPaper('custom');
    };
    img.onerror = () => {
      showPopupWarning("โหลดรูปใบงานไม่สำเร็จ", "ไม่สามารถดึงรูปภาพใบงานมาวางบนกระดานได้");
    };
    img.src = fileUrl;
  }
}

async function renderWorksheetPdfPageToBg(pageNum) {
  if (!hwDrawState.worksheetPdfDoc) return;
  try {
    const page = await hwDrawState.worksheetPdfDoc.getPage(pageNum);
    const vp1 = page.getViewport({ scale: 1 });

    if ((vp1.height > vp1.width && hwDrawState.orientation === 'landscape') ||
        (vp1.width > vp1.height && hwDrawState.orientation === 'portrait')) {
      toggleHwCanvasOrientation();
    }

    const viewport = page.getViewport({ scale: 2.0 });
    const offCanvas = document.createElement('canvas');
    offCanvas.width = viewport.width;
    offCanvas.height = viewport.height;
    const offCtx = offCanvas.getContext('2d');

    await page.render({ canvasContext: offCtx, viewport }).promise;

    const img = new Image();
    img.onload = () => {
      hwDrawState.customBgImage = img;
      setHwCanvasPaper('custom');
    };
    img.src = offCanvas.toDataURL('image/png');

    const pageText = document.getElementById('hw-worksheet-pdf-page-text');
    if (pageText) {
      pageText.innerText = `หน้า ${pageNum}/${hwDrawState.worksheetPdfTotal}`;
    }
  } catch (err) {
    console.error("Error rendering PDF page to canvas background:", err);
  }
}

function changeWorksheetPdfPage(delta) {
  if (!hwDrawState.worksheetPdfDoc) return;
  const next = hwDrawState.worksheetPdfPage + delta;
  if (next < 1 || next > hwDrawState.worksheetPdfTotal) return;
  hwDrawState.worksheetPdfPage = next;
  renderWorksheetPdfPageToBg(next);
}

function handleCustomCanvasBgUpload(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      hwDrawState.customBgImage = img;
      setHwCanvasPaper('custom');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  input.value = '';
}

// Unified Undo / Redo / Clear Engine (Tracks both Freehand Ink AND Vector Flowchart Shapes!)
function pushHwUndoState() {
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!drawCanvas) return;
  const ctx = drawCanvas.getContext('2d');
  const snap = {
    raster: ctx.getImageData(0, 0, drawCanvas.width, drawCanvas.height),
    shapes: cloneHwShapesList(hwDrawState.shapes)
  };
  hwDrawState.undoStack.push(snap);
  if (hwDrawState.undoStack.length > hwDrawState.maxHistory) {
    hwDrawState.undoStack.shift();
  }
  hwDrawState.redoStack = [];
  saveCurrentSheetStateToMemory();
}

function restoreHwHistoryEntry(entry) {
  if (!entry) return;
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (drawCanvas && entry.raster) {
    drawCanvas.getContext('2d').putImageData(entry.raster, 0, 0);
  }
  hwDrawState.shapes = cloneHwShapesList(entry.shapes || []);
  if (hwDrawState.selectedShapeId && !hwDrawState.shapes.some(s => s.id === hwDrawState.selectedShapeId)) {
    hwDrawState.selectedShapeId = null;
  }
  renderHwShapesLayer(true);
  saveCurrentSheetStateToMemory();
}

function undoHwCanvas() {
  if (hwDrawState.undoStack.length <= 1) return;
  const current = hwDrawState.undoStack.pop();
  hwDrawState.redoStack.push(current);
  const prev = hwDrawState.undoStack[hwDrawState.undoStack.length - 1];
  restoreHwHistoryEntry(prev);
}

function redoHwCanvas() {
  if (hwDrawState.redoStack.length === 0) return;
  const next = hwDrawState.redoStack.pop();
  if (next) {
    hwDrawState.undoStack.push(next);
    restoreHwHistoryEntry(next);
  }
}

function clearHwDrawLayerOnly() {
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (drawCanvas) {
    drawCanvas.getContext('2d').clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  }
  hwDrawState.shapes = [];
  hwDrawState.selectedShapeId = null;
  renderHwShapesLayer(true);
  hwDrawState.hasInkOnCurrentSheet = false;
}

function clearHwCanvasConfirm() {
  showPopupConfirm(
    "ล้างหน้ากระดานนี้?",
    "ต้องการลบข้อความ รูปทรง Flowchart และภาพที่วาดบนหน้านี้ทั้งหมดเพื่อเริ่มเขียนใหม่ใช่หรือไม่? (พื้นหลังใบงานจะไม่ถูกลบ)",
    "ล้างหน้ากระดาน",
    () => {
      clearHwDrawLayerOnly();
      pushHwUndoState();
    }
  );
}

// Stage Zoom & Fullscreen
function zoomHwCanvasStage(delta) {
  hwDrawState.zoom = Math.min(1.6, Math.max(0.45, Math.round((hwDrawState.zoom + delta) * 100) / 100));
  applyHwCanvasZoom();
}

function fitHwCanvasStage() {
  const workspace = document.getElementById('hw-canvas-workspace');
  const drawCanvas = document.getElementById('hw-draw-canvas');
  if (!workspace || !drawCanvas) return;

  const availW = Math.max(320, workspace.clientWidth - 28);
  const availH = Math.max(280, workspace.clientHeight - 28);
  const fitScale = Math.min(1.0, availW / drawCanvas.width, availH / drawCanvas.height);
  hwDrawState.zoom = Math.max(0.45, Math.round(fitScale * 100) / 100);
  applyHwCanvasZoom();
}

function applyHwCanvasZoom() {
  const stage = document.getElementById('hw-canvas-stage');
  const drawCanvas = document.getElementById('hw-draw-canvas');
  const label = document.getElementById('hw-canvas-zoom-label');
  if (!stage || !drawCanvas) return;

  const scaledW = Math.round(drawCanvas.width * hwDrawState.zoom);
  const scaledH = Math.round(drawCanvas.height * hwDrawState.zoom);
  stage.style.width = `${scaledW}px`;
  stage.style.height = `${scaledH}px`;

  if (label) {
    label.innerText = `${Math.round(hwDrawState.zoom * 100)}%`;
  }
}

function toggleHwCanvasFullscreen() {
  const container = document.getElementById('drawing-studio-container');
  const icon = document.getElementById('hw-fullscreen-icon');
  if (!container) return;
  const isFull = container.classList.toggle('is-fullscreen');
  if (icon) {
    icon.className = isFull ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
  }
  setTimeout(fitHwCanvasStage, 100);
}

// Composite Export & Multi-Sheet Sync to Homework Submission
function createHwCompositeCanvas() {
  const bgCanvas = document.getElementById('hw-bg-canvas');
  const drawCanvas = document.getElementById('hw-draw-canvas');
  const shapeCanvas = document.getElementById('hw-shape-canvas');
  if (!bgCanvas || !drawCanvas) return null;

  // Render shapes cleanly without selection handles before exporting
  renderHwShapesLayer(false);

  const outCanvas = document.createElement('canvas');
  outCanvas.width = drawCanvas.width;
  outCanvas.height = drawCanvas.height;
  const outCtx = outCanvas.getContext('2d');

  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, outCanvas.width, outCanvas.height);
  outCtx.drawImage(bgCanvas, 0, 0);
  outCtx.drawImage(drawCanvas, 0, 0);
  if (shapeCanvas) {
    outCtx.drawImage(shapeCanvas, 0, 0);
  }

  // Restore selection handles if a shape was selected
  renderHwShapesLayer(true);
  return outCanvas;
}

function downloadHwCanvasImage() {
  commitHwFloatingText();
  const outCanvas = createHwCompositeCanvas();
  if (!outCanvas) return;

  const sheetNum = hwDrawState.currentSheetIndex + 1;
  const link = document.createElement('a');
  link.download = `ใบงานที่วาด_แผ่นที่_${sheetNum}.png`;
  link.href = outCanvas.toDataURL('image/png');
  link.click();
}

// Syncs a specific sheet in hwDrawState.sheets into currentSelectedStudentFiles (updates in-place if already attached!)
function syncSheetToStudentFiles(sheetIndex, callback) {
  commitHwFloatingText();
  saveCurrentSheetStateToMemory();

  const sheet = hwDrawState.sheets[sheetIndex];
  if (!sheet) {
    if (typeof callback === 'function') callback();
    return;
  }

  const outCanvas = createHwCompositeCanvas();
  if (!outCanvas) {
    if (typeof callback === 'function') callback();
    return;
  }

  const sheetNum = sheetIndex + 1;
  const fileName = `แผ่นงานเขียน_iPad_แผ่นที่_${sheetNum}.png`;

  outCanvas.toBlob((blob) => {
    if (!blob) {
      if (typeof callback === 'function') callback();
      return;
    }
    const file = new File([blob], fileName, { type: 'image/png', lastModified: Date.now() });
    const fileSizeMb = (file.size / (1024 * 1024)).toFixed(2);
    const fileSizeText = file.size > 1024 * 1024 ? `${fileSizeMb} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    const previewUrl = URL.createObjectURL(file);

    const existingIdx = currentSelectedStudentFiles.findIndex(item => item.sheetId === sheet.id);
    const fileEntry = {
      file: file,
      previewUrl: previewUrl,
      isPdf: false,
      name: fileName,
      size: file.size,
      sizeText: fileSizeText,
      sheetId: sheet.id
    };

    if (existingIdx !== -1) {
      const oldItem = currentSelectedStudentFiles[existingIdx];
      if (oldItem && oldItem.previewUrl && oldItem.previewUrl.startsWith('blob:')) {
        try { URL.revokeObjectURL(oldItem.previewUrl); } catch (err) {}
      }
      currentSelectedStudentFiles[existingIdx] = fileEntry;
    } else {
      currentSelectedStudentFiles.push(fileEntry);
    }

    currentSelectedStudentFile = currentSelectedStudentFiles[0] ? currentSelectedStudentFiles[0].file : null;
    renderStudentSelectedFilesPreview();
    if (typeof callback === 'function') callback(sheetNum);
  }, 'image/png', 0.95);
}

function saveHwCanvasToHomeworkSubmission() {
  syncSheetToStudentFiles(hwDrawState.currentSheetIndex, () => {
    const totalSheets = hwDrawState.sheets.length;
    closeModal('modal-homework-canvas');
    showPopupSuccess(
      `บันทึกแผ่นงานทั้งหมด (${totalSheets} แผ่น) เรียบร้อย!`,
      `คุณสามารถกดปุ่ม "แก้ไข" บนการ์ดแผ่นงานที่ต้องการเพื่อกลับไปขยับรูปทรงหรือแก้ไขแผ่นเก่าได้ตลอดเวลาก่อนกดยืนยันการส่งงาน`
    );
  });
}

function saveHwCanvasAndNewPage() {
  syncSheetToStudentFiles(hwDrawState.currentSheetIndex, (savedSheetNum) => {
    const newSheetIdx = hwDrawState.sheets.length;
    const newSheet = createBlankSheetEntry(newSheetIdx);
    hwDrawState.sheets.push(newSheet);
    hwDrawState.currentSheetIndex = newSheetIdx;

    clearHwDrawLayerOnly();
    hwDrawState.undoStack = [];
    hwDrawState.redoStack = [];

    // If a multi-page teacher PDF worksheet is active, automatically advance to next page
    if (hwDrawState.worksheetPdfDoc && hwDrawState.worksheetPdfPage < hwDrawState.worksheetPdfTotal) {
      changeWorksheetPdfPage(1);
    } else {
      renderHwBackgroundLayer();
    }

    pushHwUndoState();
    saveCurrentSheetStateToMemory();
    renderHwSheetsNavTabs();

    showPopupSuccess(
      `บันทึกแผ่นที่ ${savedSheetNum} และสร้างแผ่นที่ ${newSheetIdx + 1} แล้ว!`,
      `คุณสามารถคลิกปุ่ม "แผ่นที่ 1, แผ่นที่ 2..." ด้านบนของกระดานเพื่อสลับกลับไปแก้ไขแผ่นกระดาษเก่าได้ตลอดเวลา`
    );
  });
}


