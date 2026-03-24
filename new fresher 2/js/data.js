// ============================================================
//  OnboardFlow — data.js  (All mock data + services)
// ============================================================

/* ---- Helpers ---- */
const genId = () => Math.random().toString(36).slice(2, 10);
const today = () => new Date().toISOString().split('T')[0];
const daysAgo = n => { const d=new Date(); d.setDate(d.getDate()-n); return d.toISOString().split('T')[0]; };
const daysLater = n => { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().split('T')[0]; };

/* ---- DB Seed / Init ---- */
const DB_KEY = 'onboardflow_db';

function getDB() {
  try { return JSON.parse(localStorage.getItem(DB_KEY)) || {}; }
  catch(e) { return {}; }
}
function setDB(db) { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
function getCol(col) { const db=getDB(); return db[col] || []; }
function setCol(col, data) { const db=getDB(); db[col]=data; setDB(db); }
function addToCol(col, item) { const arr=getCol(col); arr.push(item); setCol(col,arr); return item; }
function updateInCol(col, id, patch) {
  const arr=getCol(col);
  const idx=arr.findIndex(x=>x.id===id);
  if(idx>=0) { arr[idx]={...arr[idx],...patch}; setCol(col,arr); return arr[idx]; }
  return null;
}
function removeFromCol(col, id) { setCol(col, getCol(col).filter(x=>x.id!==id)); }
function findInCol(col, pred) { return getCol(col).find(pred); }
function filterCol(col, pred) { return getCol(col).filter(pred); }

/* =============================================
   SEED DATA
   ============================================= */
const SEED = {
  users: [
    { id:'admin1', name:'Priya Sharma', email:'admin@onboardflow.io', password:'admin123', role:'admin', avatar:'PS', department:'HR', designation:'HR Head', phone:'+91-9876543210', joinDate:'2020-01-15' },
    { id:'fresher1', name:'Arjun Mehta', email:'arjun@onboardflow.io', password:'fresher123', role:'fresher', avatar:'AM', department:'Engineering', designation:'Junior Developer', phone:'+91-9123456780', joinDate: daysAgo(18), startDate: daysAgo(18), streak:12, engagementScore:72, riskScore:22 },
    { id:'fresher2', name:'Sneha Patel', email:'sneha@onboardflow.io', password:'fresher123', role:'fresher', avatar:'SP', department:'Marketing', designation:'Marketing Analyst', phone:'+91-9234567891', joinDate: daysAgo(35), startDate: daysAgo(35), streak:5, engagementScore:44, riskScore:58 },
    { id:'fresher3', name:'Rohan Kumar', email:'rohan@onboardflow.io', password:'fresher123', role:'fresher', avatar:'RK', department:'Finance', designation:'Finance Associate', phone:'+91-9345678902', joinDate: daysAgo(8), startDate: daysAgo(8), streak:8, engagementScore:60, riskScore:30 },
    { id:'buddy1', name:'Kavya Nair', email:'buddy@onboardflow.io', password:'buddy123', role:'buddy', avatar:'KN', department:'Engineering', designation:'Senior Developer', phone:'+91-9456789013', joinDate:'2022-03-10', workload:65 },
    { id:'buddy2', name:'Rahul Singh', email:'rahul.buddy@onboardflow.io', password:'buddy123', role:'buddy', avatar:'RS', department:'Marketing', designation:'Marketing Lead', phone:'+91-9567890124', joinDate:'2021-07-22', workload:40 },
  ],
  fresherProfiles: [
    { id:'fp1', fresherId:'fresher1', name:'Arjun Mehta', department:'Engineering', designation:'Junior Developer', startDate:daysAgo(18), overallProgress:48, phase:'Foundation', buddyId:'buddy1', status:'active', riskLevel:'Low', wellnessIndex:7.4, avgQuizScore:72, tasksCompleted:8, tasksTotal:14, streakDays:12 },
    { id:'fp2', fresherId:'fresher2', name:'Sneha Patel', department:'Marketing', designation:'Marketing Analyst', startDate:daysAgo(35), overallProgress:62, phase:'Growth', buddyId:'buddy2', status:'at-risk', riskLevel:'High', wellnessIndex:4.8, avgQuizScore:55, tasksCompleted:12, tasksTotal:20, streakDays:5 },
    { id:'fp3', fresherId:'fresher3', name:'Rohan Kumar', department:'Finance', designation:'Finance Associate', startDate:daysAgo(8), overallProgress:28, phase:'Foundation', buddyId:null, status:'active', riskLevel:'Low', wellnessIndex:6.9, avgQuizScore:80, tasksCompleted:4, tasksTotal:10, streakDays:8 },
  ],
  courses: [
    // Phase 1
    { id:'c1', phase:1, title:'Company Orientation', icon:'🏢', desc:'Learn about company culture, mission, and team.', progress:100, duration:'2h 30m', difficulty:'beginner', prerequisites:[], locked:false, completedAt:daysAgo(15) },
    { id:'c2', phase:1, title:'Tech Stack & Tools Setup', icon:'🛠️', desc:'Setup your dev environment and learn core tools.', progress:75, duration:'3h', difficulty:'beginner', prerequisites:['c1'], locked:false, completedAt:null },
    { id:'c3', phase:1, title:'Code Standards & Best Practices', icon:'📋', desc:'Understand coding standards, PR workflow, and reviews.', progress:30, duration:'2h', difficulty:'intermediate', prerequisites:['c2'], locked:false, completedAt:null },
    { id:'c4', phase:1, title:'Security & Compliance 101', icon:'🔒', desc:'Essential security policies and data handling.', progress:0, duration:'1h 30m', difficulty:'beginner', prerequisites:['c1'], locked:true, completedAt:null },
    // Phase 2
    { id:'c5', phase:2, title:'System Architecture Deep Dive', icon:'🏗️', desc:'Understand the overall system and microservices.', progress:0, duration:'4h', difficulty:'intermediate', prerequisites:['c3'], locked:true, completedAt:null },
    { id:'c6', phase:2, title:'Agile & Scrum Fundamentals', icon:'🔄', desc:'Master agile methodology and sprint ceremonies.', progress:0, duration:'2h', difficulty:'beginner', prerequisites:['c1'], locked:true, completedAt:null },
    { id:'c7', phase:2, title:'Frontend Engineering', icon:'💻', desc:'Advanced React patterns and state management.', progress:0, duration:'5h', difficulty:'advanced', prerequisites:['c5'], locked:true, completedAt:null },
    // Phase 3
    { id:'c8', phase:3, title:'Leadership & Communication', icon:'🎯', desc:'Develop leadership skills for tech leads.', progress:0, duration:'3h', difficulty:'intermediate', prerequisites:['c6'], locked:true, completedAt:null },
    { id:'c9', phase:3, title:'Capstone Project', icon:'🚀', desc:'End-to-end project demonstrating all skills.', progress:0, duration:'8h', difficulty:'advanced', prerequisites:['c7','c8'], locked:true, completedAt:null },
  ],
  courseContent: {
    c1: {
      videos: [
        { id:'v1', title:'Welcome to the Team', duration:'15 mins', watched:true, youtubeId:'dQw4w9WgXcQ' },
        { id:'v2', title:'Mission & Vision', duration:'10 mins', watched:true, youtubeId:'dQw4w9WgXcQ' },
        { id:'v3', title:'Team Introduction', duration:'8 mins', watched:false, youtubeId:'dQw4w9WgXcQ' },
      ],
      documents: [
        { id:'d1', title:'Culture Handbook', type:'PDF', size:'2.4MB', acknowledged:true },
        { id:'d2', title:'Code of Conduct', type:'PDF', size:'1.1MB', acknowledged:true },
        { id:'d3', title:'Benefits Guide', type:'PDF', size:'3.2MB', acknowledged:false },
      ],
      references: [
        { id:'r1', title:'Leadership Team Bios', url:'#' },
        { id:'r2', title:'Company Timeline', url:'#' },
        { id:'r3', title:'Glossary of Terms', url:'#' },
      ],
      quizzes: [
        { id:'q1', title:'Quick Quiz', type:'quiz', questions:5, passingScore:70, score:80, taken:true,
          items:[
            { q:'What is our company mission?', opts:['Build great products','Change the world','Empower people through tech','All of the above'], answer:2 },
            { q:'How many founding members does our company have?', opts:['2','3','5','7'], answer:1 },
            { q:'Which tool do we use for project management?', opts:['Trello','Jira','Asana','Monday'], answer:1 },
            { q:'What is the company\'s core value?', opts:['Speed','Innovation','Integrity','Growth'], answer:2 },
            { q:'Which communication tool is primary?', opts:['Email','WhatsApp','Slack','Teams'], answer:2 },
          ]},
        { id:'q2', title:'Practice Test', type:'test', questions:15, passingScore:70, score:65, taken:true, items:[] },
        { id:'q3', title:'Final Assessment', type:'final', questions:25, passingScore:70, score:null, taken:false, items:[] },
      ]
    },
    c2: {
      videos: [
        { id:'v4', title:'Dev Environment Setup', duration:'20 mins', watched:true, youtubeId:'dQw4w9WgXcQ' },
        { id:'v5', title:'Git Workflow', duration:'15 mins', watched:false, youtubeId:'dQw4w9WgXcQ' },
      ],
      documents: [
        { id:'d4', title:'Setup Guide', type:'PDF', size:'1.8MB', acknowledged:false },
        { id:'d5', title:'Tool Access List', type:'PDF', size:'0.5MB', acknowledged:false },
      ],
      references: [
        { id:'r4', title:'Tech Stack Overview', url:'#' },
      ],
      quizzes: [
        { id:'q4', title:'Tools Quick Check', type:'quiz', questions:5, passingScore:70, score:null, taken:false,
          items:[
            { q:'Which version control system do we use?', opts:['SVN','Mercurial','Git','CVS'], answer:2 },
            { q:'What is our primary IDE?', opts:['Eclipse','IntelliJ','VS Code','Webstorm'], answer:2 },
            { q:'Which CI/CD tool is used?', opts:['Jenkins','GitHub Actions','CircleCI','Travis'], answer:1 },
            { q:'What is the main language?', opts:['Java','Python','JavaScript/TypeScript','Go'], answer:2 },
            { q:'Which container platform?', opts:['Podman','Docker','LXC','containerd'], answer:1 },
          ]},
      ]
    },
    c3:{videos:[{id:'v6',title:'PR Review Process',duration:'12 mins',watched:false,youtubeId:'dQw4w9WgXcQ'}],documents:[{id:'d6',title:'Code Style Guide',type:'PDF',size:'0.9MB',acknowledged:false}],references:[{id:'r5',title:'ESLint Config',url:'#'}],quizzes:[{id:'q5',title:'Standards Quiz',type:'quiz',questions:5,passingScore:70,score:null,taken:false,items:[{q:'Max line length?',opts:['80','100','120','No limit'],answer:1},{q:'Tabs or spaces?',opts:['Tabs','Spaces (2)','Spaces (4)','Either'],answer:1},{q:'Commit message format?',opts:['anything','Conventional Commits','Jira ID first','Author name'],answer:1},{q:'PR review turnaround?',opts:['24h','48h','72h','1 week'],answer:0},{q:'Code coverage target?',opts:['50%','70%','80%','90%'],answer:2}]}]},
    c4:{videos:[],documents:[{id:'d7',title:'Security Policy',type:'PDF',size:'1.5MB',acknowledged:false}],references:[],quizzes:[]},
    c5:{videos:[],documents:[],references:[],quizzes:[]},
    c6:{videos:[],documents:[],references:[],quizzes:[]},
    c7:{videos:[],documents:[],references:[],quizzes:[]},
    c8:{videos:[],documents:[],references:[],quizzes:[]},
    c9:{videos:[],documents:[],references:[],quizzes:[]},
  },
  tasks: [
    { id:'t1', fresherId:'fresher1', title:'Complete IT Setup Form', desc:'Fill out the IT onboarding form so accounts can be provisioned.', dueDate:daysAgo(2), priority:'high', status:'overdue', category:'Admin' },
    { id:'t2', fresherId:'fresher1', title:'Meet with Buddy', desc:'Schedule and attend first meeting with your assigned buddy.', dueDate:daysLater(3), priority:'high', status:'pending', category:'Networking' },
    { id:'t3', fresherId:'fresher1', title:'Read HR Policy Document', desc:'Read and acknowledge the HR policy handbook.', dueDate:daysLater(5), priority:'medium', status:'pending', category:'Compliance' },
    { id:'t4', fresherId:'fresher1', title:'Submit First Week Reflection', desc:'Write a short reflection about your first week.', dueDate:daysLater(7), priority:'low', status:'pending', category:'Reflection' },
    { id:'t5', fresherId:'fresher1', title:'Complete Company Orientation Course', desc:'Finish the company orientation e-learning module.', dueDate:daysAgo(5), priority:'high', status:'done', category:'Learning' },
    { id:'t6', fresherId:'fresher2', title:'Submit Tax Documents', desc:'Submit mandatory tax forms to HR.', dueDate:daysAgo(4), priority:'high', status:'overdue', category:'Admin' },
    { id:'t7', fresherId:'fresher2', title:'Complete Marketing Onboarding', desc:'Complete the marketing onboarding deck.', dueDate:daysLater(2), priority:'medium', status:'pending', category:'Learning' },
    { id:'t8', fresherId:'fresher3', title:'IT Account Setup', desc:'Set up all required IT accounts.', dueDate:daysLater(4), priority:'high', status:'pending', category:'Admin' },
  ],
  milestones: [
    { id:'m1', fresherId:'fresher1', title:'Day 1 Orientation', date:daysAgo(18), status:'completed', icon:'🎉' },
    { id:'m2', fresherId:'fresher1', title:'Tech Stack Setup', date:daysAgo(10), status:'completed', icon:'🛠️' },
    { id:'m3', fresherId:'fresher1', title:'First Code Review', date:daysLater(5), status:'current', icon:'💻' },
    { id:'m4', fresherId:'fresher1', title:'30-Day Check-in', date:daysLater(12), status:'upcoming', icon:'📊' },
    { id:'m5', fresherId:'fresher1', title:'Phase 1 Complete', date:daysLater(12), status:'upcoming', icon:'🏆' },
    { id:'m6', fresherId:'fresher1', title:'Phase 2 Start', date:daysLater(13), status:'upcoming', icon:'🚀' },
    { id:'m7', fresherId:'fresher1', title:'60-Day Review', date:daysLater(42), status:'upcoming', icon:'⭐' },
    { id:'m8', fresherId:'fresher1', title:'Graduation', date:daysLater(72), status:'upcoming', icon:'🎓' },
  ],
  wellnessCheckins: [
    { id:'w1', fresherId:'fresher1', date:daysAgo(6), mood:7, energy:8, workload:5, feedback:'Good week overall', anonymous:false },
    { id:'w2', fresherId:'fresher1', date:daysAgo(5), mood:6, energy:7, workload:6, feedback:'', anonymous:false },
    { id:'w3', fresherId:'fresher1', date:daysAgo(4), mood:8, energy:8, workload:4, feedback:'Enjoying the work', anonymous:false },
    { id:'w4', fresherId:'fresher1', date:daysAgo(3), mood:7, energy:6, workload:7, feedback:'', anonymous:false },
    { id:'w5', fresherId:'fresher1', date:daysAgo(2), mood:9, energy:9, workload:3, feedback:'Great team sync!', anonymous:false },
    { id:'w6', fresherId:'fresher1', date:daysAgo(1), mood:8, energy:7, workload:5, feedback:'', anonymous:false },
    { id:'w7', fresherId:'fresher2', date:daysAgo(3), mood:3, energy:4, workload:9, feedback:'Feeling overwhelmed', anonymous:false },
    { id:'w8', fresherId:'fresher2', date:daysAgo(2), mood:4, energy:3, workload:8, feedback:'', anonymous:false },
    { id:'w9', fresherId:'fresher2', date:daysAgo(1), mood:3, energy:5, workload:9, feedback:'Too many tasks', anonymous:false },
  ],
  weeklyGoals: [
    { id:'wg1', fresherId:'fresher1', week:'2025-W04', goal:'Complete React module and do 2 PRs', status:'completed', setDate:daysAgo(7) },
    { id:'wg2', fresherId:'fresher1', week:'2025-W05', goal:'Review system architecture and finish orientation quiz', status:'active', setDate:daysAgo(0) },
  ],
  monthlyGoals: [
    { id:'mg1', fresherId:'fresher1', month:'2025-03', goal:'Complete Phase 1 of onboarding and get first task merged', status:'active', setDate:daysAgo(18) },
  ],
  messages: [
    { id:'msg1', from:'buddy1', to:'fresher1', fromName:'Kavya Nair', toName:'Arjun Mehta', subject:'Welcome to the team!', body:'Hi Arjun! I\'m so excited to be your buddy. Let me know if you have any questions. Looking forward to our first meeting!', date:daysAgo(17), read:true, folder:'inbox' },
    { id:'msg2', from:'admin1', to:'fresher1', fromName:'Priya Sharma', toName:'Arjun Mehta', subject:'Your credentials are ready', body:'Hi Arjun, your system credentials have been provisioned. Please check the Credential Vault section in your dashboard. Welcome aboard!', date:daysAgo(16), read:true, folder:'inbox' },
    { id:'msg3', from:'fresher1', to:'buddy1', fromName:'Arjun Mehta', toName:'Kavya Nair', subject:'Re: Welcome to the team!', body:'Thanks Kavya! Really excited to get started. Can we schedule our first meeting for next Monday?', date:daysAgo(15), read:true, folder:'sent' },
    { id:'msg4', from:'admin1', to:'fresher1', fromName:'Priya Sharma', toName:'Arjun Mehta', subject:'Please complete your IT setup form', body:'Hi Arjun, this is a reminder to complete your IT setup form. It\'s overdue. Please submit it as soon as possible.', date:daysAgo(1), read:false, folder:'inbox' },
    { id:'msg5', from:'buddy1', to:'fresher2', fromName:'Kavya Nair', toName:'Sneha Patel', subject:'Wellness Check-in', body:'Hi Sneha, I noticed your wellness scores have been low this week. I\'m here to help — please don\'t hesitate to reach out. Let\'s schedule a quick chat.', date:daysAgo(1), read:false, folder:'inbox' },
  ],
  meetings: [
    { id:'mt1', buddyId:'buddy1', fresherId:'fresher1', title:'Weekly Sync', date:daysLater(2), time:'10:00 AM', duration:30, type:'Video', agenda:'Review week 3 progress, discuss tech stack questions', status:'scheduled' },
    { id:'mt2', buddyId:'buddy1', fresherId:'fresher1', title:'Kick-off Meeting', date:daysAgo(15), time:'11:00 AM', duration:60, type:'In-person', agenda:'Introduction and onboarding plan', status:'completed' },
    { id:'mt3', buddyId:'buddy2', fresherId:'fresher2', title:'Progress Review', date:daysLater(1), time:'2:00 PM', duration:45, type:'Video', agenda:'Review low wellness scores, support plan', status:'scheduled' },
  ],
  meetingNotes: [
    { id:'mn1', meetingId:'mt2', topics:'Discussed onboarding plan for first 30 days. Arjun is settling in well. Set up dev environment together.', actionItems:[{text:'Complete orientation quiz by end of week',done:true,assignee:'Arjun'},{text:'Share architecture docs',done:true,assignee:'Kavya'}], nextSteps:'Schedule weekly sync every Tuesday', followUpDate:daysLater(7), createdAt:daysAgo(15) },
  ],
  doubts: [
    { id:'dbt1', fresherId:'fresher1', buddyId:'buddy1', question:'I\'m confused about the Git branching strategy we use. When should I branch off main vs develop?', status:'open', createdAt:daysAgo(2), response:null },
    { id:'dbt2', fresherId:'fresher2', buddyId:'buddy2', question:'What is the best way to request time off during onboarding?', status:'resolved', createdAt:daysAgo(5), response:'Please fill out the leave form in the HR portal and CC your manager.', resolvedAt:daysAgo(4) },
  ],
  alerts: [
    { id:'al1', fresherId:'fresher1', type:'task_overdue', severity:'medium', title:'Task Overdue: IT Setup Form', desc:'Arjun Mehta\'s IT Setup Form is 2 days overdue.', date:daysAgo(2), resolved:false, actions:['send_reminder','extend_deadline','escalate_hr'] },
    { id:'al2', fresherId:'fresher2', type:'low_wellness', severity:'high', title:'Low Wellness Alert: Sneha Patel', desc:'Sneha\'s wellness index has been below 4 for 3 consecutive days.', date:daysAgo(1), resolved:false, actions:['send_wellness_check','notify_buddy','ignore'] },
    { id:'al3', fresherId:'fresher2', type:'low_quiz_score', severity:'medium', title:'Low Quiz Score Alert: Sneha Patel', desc:'Sneha scored 55% on the Marketing Fundamentals quiz. Below passing (70%).', date:daysAgo(3), resolved:false, actions:['assign_remedial','schedule_session','ignore'] },
    { id:'al4', fresherId:'fresher3', type:'missed_milestone', severity:'low', title:'Missed Milestone: Rohan Kumar', desc:'Rohan has not yet completed the Day 7 IT setup milestone.', date:daysAgo(1), resolved:false, actions:['review_progress','adjust_timeline','notify_manager'] },
  ],
  credentials: [
    { id:'cr1', fresherId:'fresher1', type:'Email Account', username:'arjun.mehta@company.io', password:'Ax7!kP2#mN', status:'active', provisionedAt:daysAgo(17), acknowledgedAt:daysAgo(16) },
    { id:'cr2', fresherId:'fresher1', type:'Slack', username:'arjun.mehta', password:'Bq9@rT4$jL', status:'active', provisionedAt:daysAgo(17), acknowledgedAt:daysAgo(16) },
    { id:'cr3', fresherId:'fresher1', type:'GitHub', username:'arjun-mehta-co', password:'Cz3#sW8%vM', status:'active', provisionedAt:daysAgo(16), acknowledgedAt:null },
    { id:'cr4', fresherId:'fresher1', type:'Jira', username:'arjun.mehta@company.io', password:'Dw5$uX9^bN', status:'generated', provisionedAt:daysAgo(5), acknowledgedAt:null },
    { id:'cr5', fresherId:'fresher1', type:'VPN', username:'amehta_vpn', password:'Ev1%yZ2&cO', status:'pending', provisionedAt:null, acknowledgedAt:null },
    { id:'cr6', fresherId:'fresher1', type:'Equipment', details:'MacBook Pro 14" M3, Asset ID: APL-2024-1234', status:'active', provisionedAt:daysAgo(18), acknowledgedAt:daysAgo(18) },
  ],
  documents: [
    { id:'doc1', title:'Employee Handbook 2025', category:'HR', size:'4.5MB', uploadedAt:daysAgo(30), requiredFor:'all', version:'v2.1' },
    { id:'doc2', title:'Code of Conduct', category:'Compliance', size:'1.2MB', uploadedAt:daysAgo(30), requiredFor:'all', version:'v3.0' },
    { id:'doc3', title:'IT Security Policy', category:'IT', size:'2.1MB', uploadedAt:daysAgo(20), requiredFor:'all', version:'v1.5' },
    { id:'doc4', title:'Benefits & Perks Guide', category:'HR', size:'3.8MB', uploadedAt:daysAgo(30), requiredFor:'all', version:'v2.0' },
    { id:'doc5', title:'Engineering Standards', category:'Engineering', size:'2.7MB', uploadedAt:daysAgo(15), requiredFor:'Engineering', version:'v4.1' },
  ],
  documentAcknowledgments: [
    { id:'da1', docId:'doc1', fresherId:'fresher1', acknowledgedAt:daysAgo(15) },
    { id:'da2', docId:'doc2', fresherId:'fresher1', acknowledgedAt:daysAgo(14) },
  ],
  notifications: [
    { id:'n1', userId:'fresher1', type:'message', title:'New message from Kavya Nair', desc:'Welcome to the team!', read:false, date:daysAgo(17), link:'inbox.html' },
    { id:'n2', userId:'fresher1', type:'task', title:'Task Overdue', desc:'IT Setup Form is overdue', read:false, date:daysAgo(2), link:'#tasks' },
    { id:'n3', userId:'admin1', type:'alert', title:'High Risk Alert', desc:'Sneha Patel wellness index critical', read:false, date:daysAgo(1), link:'admin.html#alerts' },
    { id:'n4', userId:'buddy1', type:'doubt', title:'New Doubt from Arjun', desc:'Git branching strategy question', read:false, date:daysAgo(2), link:'buddy.html#doubts' },
  ],
  buddyAssignments: [
    { id:'ba1', buddyId:'buddy1', fresherId:'fresher1', assignedAt:daysAgo(18), matchScore:88, initialMeetingDate:daysAgo(15) },
    { id:'ba2', buddyId:'buddy2', fresherId:'fresher2', assignedAt:daysAgo(35), matchScore:74, initialMeetingDate:daysAgo(32) },
  ],
};

/* Initialise the DB once */
function initDB() {
  const db = getDB();
  if (db._seeded) return;
  Object.keys(SEED).forEach(k => { db[k] = SEED[k]; });
  db._seeded = true;
  setDB(db);
}
initDB();

/* =============================================
   SERVICES
   ============================================= */

/* ---- Email Service ---- */
const EmailService = {
  send(to, subject, html) {
    console.log(`📧 EMAIL SENT\n  To: ${to}\n  Subject: ${subject}\n  Body (HTML): ${html.substring(0,120)}...`);
    addToCol('emailLog', { id:genId(), to, subject, sentAt:new Date().toISOString(), status:'sent' });
    return true;
  },
  sendWelcome(fresher) {
    return this.send(fresher.email, 'Welcome to the Company!',
      `<h1>Welcome ${fresher.name}!</h1><p>We are thrilled to have you on board. Your onboarding portal is ready.</p>`);
  },
  sendCredentialPackage(fresher) {
    return this.send(fresher.email, 'Your Credential Package is Ready',
      `<h1>Credentials Ready</h1><p>Your system credentials have been generated. Login to OnboardFlow to view them securely.</p>`);
  },
  sendBuddyAssignment(fresher, buddy) {
    this.send(fresher.email, `You've been assigned a buddy: ${buddy.name}`,
      `<h2>Meet your Buddy!</h2><p>${buddy.name} from ${buddy.department} will guide you through your onboarding journey.</p>`);
    this.send(buddy.email, `New mentee assigned: ${fresher.name}`,
      `<h2>New Buddy Assignment</h2><p>You've been matched with ${fresher.name} (${fresher.department}). Please schedule your first meeting soon.</p>`);
  },
  sendMeetingInvite(to, meeting) {
    return this.send(to, `Meeting Invite: ${meeting.title}`,
      `<h2>${meeting.title}</h2><p>Date: ${meeting.date} at ${meeting.time}<br>Duration: ${meeting.duration} mins<br>Type: ${meeting.type}<br>Agenda: ${meeting.agenda}</p><p>A calendar invite (.ics) is attached.</p>`);
  },
  sendReminder(fresher, task) {
    return this.send(fresher.email, `Task Reminder: ${task.title}`,
      `<h2>Task Reminder</h2><p>This is a friendly reminder that "${task.title}" is due on ${task.dueDate}. Please complete it at your earliest convenience.</p>`);
  },
  sendWellnessCheck(fresher) {
    return this.send(fresher.email, 'Wellness Check-In',
      `<h2>How are you doing?</h2><p>We noticed your wellness score has been low. Please take a moment to check in on OnboardFlow. We are here to support you!</p>`);
  },
  sendDoubtResolved(fresher, doubt) {
    return this.send(fresher.email, 'Your Doubt Has Been Resolved',
      `<h2>Question Answered!</h2><p>Your question: "${doubt.question}"</p><p>Answer: ${doubt.response}</p>`);
  },
  sendMeetingNotes(fresher, notes, meeting) {
    return this.send(fresher.email, `Meeting Summary: ${meeting.title}`,
      `<h2>Meeting Notes</h2><h3>Topics Discussed</h3><p>${notes.topics}</p><h3>Next Steps</h3><p>${notes.nextSteps}</p>`);
  },
};

/* ---- Alert Service ---- */
const AlertService = {
  getAll() { return getCol('alerts').filter(a=>!a.resolved); },
  resolve(id) { updateInCol('alerts', id, { resolved:true, resolvedAt:new Date().toISOString() }); },
  create(fresherId, type, severity, title, desc, actions) {
    addToCol('alerts', { id:genId(), fresherId, type, severity, title, desc, date:today(), resolved:false, actions });
  },
  performAction(alertId, action, fresherId) {
    const alert = findInCol('alerts', a => a.id === alertId);
    if (!alert) return 'Alert not found';
    const fresher = findInCol('users', u => u.id === fresherId);
    const fresherName = fresher ? fresher.name : 'Fresher';
    switch(action) {
      case 'send_reminder':
        if (fresher) EmailService.sendReminder(fresher, { title: alert.title, dueDate: today() });
        return `✅ Reminder sent to ${fresherName}`;
      case 'extend_deadline':
        return `✅ Deadline extended by 3 days for ${fresherName}`;
      case 'escalate_hr':
        EmailService.send('hr@company.io', `Escalation: ${alert.title}`, `<p>Action required for ${fresherName}: ${alert.desc}</p>`);
        return `✅ Escalated to HR`;
      case 'send_wellness_check':
        if (fresher) EmailService.sendWellnessCheck(fresher);
        return `✅ Wellness check email sent to ${fresherName}`;
      case 'notify_buddy':
        const ba = findInCol('buddyAssignments', b => b.fresherId === fresherId);
        if (ba) {
          const buddy = findInCol('users', u => u.id === ba.buddyId);
          if (buddy) EmailService.send(buddy.email, `Wellness Alert: ${fresherName}`, `<p>${fresherName}'s wellness score is critically low. Please check in with them.</p>`);
        }
        return `✅ Buddy notified`;
      case 'assign_remedial':
        return `✅ Remedial course added to ${fresherName}'s learning path`;
      case 'schedule_session':
        return `✅ Extra session scheduled — check calendar`;
      case 'review_progress':
        return `✅ Progress review opened`;
      case 'adjust_timeline':
        return `✅ Timeline adjusted for ${fresherName}`;
      case 'notify_manager':
        EmailService.send('manager@company.io', `Milestone Alert: ${fresherName}`, `<p>${alert.desc}</p>`);
        return `✅ Manager notified`;
      case 'ignore':
        AlertService.resolve(alertId);
        return `✅ Alert dismissed`;
      default:
        return `✅ Action performed`;
    }
  }
};

/* ---- Wellness Service ---- */
const WellnessService = {
  calculate(mood, energy, workload) {
    return Math.round(((mood * 0.5) + (energy * 0.3) + ((10 - workload) * 0.2)) * 10) / 10;
  },
  getTrend(fresherId) {
    const checkins = filterCol('wellnessCheckins', c => c.fresherId === fresherId);
    return checkins.sort((a,b) => a.date.localeCompare(b.date)).slice(-7);
  },
  checkIn(fresherId, mood, energy, workload, feedback, anonymous) {
    const score = this.calculate(mood, energy, workload);
    addToCol('wellnessCheckins', { id:genId(), fresherId, date:today(), mood, energy, workload, feedback, anonymous, score });
    // trigger alert if low
    if (score < 4) {
      AlertService.create(fresherId, 'low_wellness', 'high', 'Low Wellness Alert', `Wellness score of ${score} detected.`, ['send_wellness_check','notify_buddy','ignore']);
    }
    return score;
  },
  getTips(avgScore) {
    if (avgScore >= 8) return ["Keep up the great energy! 🌟", "Share your positivity with teammates.", "Consider mentoring someone."];
    if (avgScore >= 6) return ["Schedule a short walk or break between tasks.", "Connect with your buddy this week.", "Try the Pomodoro technique for focus."];
    if (avgScore >= 4) return ["Talk to your buddy or manager about workload.", "Take breaks and practice mindfulness.", "Remember: it's okay to ask for help!"];
    return ["Please reach out to HR or your buddy immediately.", "Your well-being comes first — rest is productive.", "Consider a mental health day."];
  }
};

/* ---- Learning Path Service ---- */
const LearningService = {
  getCourses() { return getCol('courses'); },
  getCourseContent(courseId) {
    const db = getDB();
    return (db.courseContent || {})[courseId] || { videos:[], documents:[], references:[], quizzes:[] };
  },
  updateProgress(courseId, percent) { updateInCol('courses', courseId, { progress: percent }); },
  acknowledgeDoc(courseId, docId) {
    const db = getDB();
    if (!db.courseContent) return;
    const content = db.courseContent[courseId];
    if (!content) return;
    const doc = content.documents.find(d => d.id === docId);
    if (doc) doc.acknowledged = true;
    setDB(db);
  },
  markVideoWatched(courseId, videoId) {
    const db = getDB();
    if (!db.courseContent) return;
    const content = db.courseContent[courseId];
    if (!content) return;
    const vid = content.videos.find(v => v.id === videoId);
    if (vid) vid.watched = true;
    setDB(db);
    this.recalcProgress(courseId);
  },
  recalcProgress(courseId) {
    const content = this.getCourseContent(courseId);
    const videos = content.videos || [];
    const docs = content.documents || [];
    const quizzes = content.quizzes || [];
    const total = videos.length + docs.length + quizzes.length;
    if (total === 0) return;
    const done = videos.filter(v=>v.watched).length + docs.filter(d=>d.acknowledged).length + quizzes.filter(q=>q.taken).length;
    const pct = Math.round((done/total)*100);
    updateInCol('courses', courseId, { progress: pct });
  },
  saveQuizResult(courseId, quizId, score) {
    const db = getDB();
    if (!db.courseContent) return;
    const content = db.courseContent[courseId];
    if (!content) return;
    const quiz = content.quizzes.find(q => q.id === quizId);
    if (quiz) { quiz.score = score; quiz.taken = true; }
    setDB(db);
    this.recalcProgress(courseId);
    addToCol('quizAttempts', { id:genId(), courseId, quizId, score, date:today() });
    // Adaptive
    const allScores = filterCol('quizAttempts', qa => qa.courseId === courseId).map(qa=>qa.score);
    const avg = allScores.reduce((a,b)=>a+b,0)/allScores.length;
    if (avg < 70) {
      AlertService.create('fresher1','low_quiz_score','medium','Low Quiz Score','Average quiz score below 70%. Remedial course recommended.',['assign_remedial','schedule_session','ignore']);
    }
    return avg;
  }
};

/* ---- Buddy Service ---- */
const BuddyService = {
  getMatchScore(buddy, fresher) {
    const deptScore = buddy.department === fresher.department ? 50 : 0;
    const domainScore = Math.random() > 0.5 ? 30 : 15; // simplified
    const workloadScore = buddy.workload < 60 ? 20 : 10;
    return Math.min(100, deptScore + domainScore + workloadScore);
  },
  getTopMatches(fresherId) {
    const fresher = findInCol('users', u => u.id === fresherId);
    if (!fresher) return [];
    const buddies = filterCol('users', u => u.role === 'buddy');
    return buddies.map(b => ({ ...b, matchScore: this.getMatchScore(b, fresher) }))
                  .sort((a,b) => b.matchScore - a.matchScore)
                  .slice(0,3);
  },
  assign(fresherId, buddyId, meetingDate) {
    const existing = findInCol('buddyAssignments', b => b.fresherId === fresherId);
    if (existing) updateInCol('buddyAssignments', existing.id, { buddyId, assignedAt:today(), initialMeetingDate:meetingDate });
    else addToCol('buddyAssignments', { id:genId(), buddyId, fresherId, assignedAt:today(), matchScore:0, initialMeetingDate:meetingDate });
    updateInCol('fresherProfiles', null, {});
    const fresher = findInCol('users', u => u.id === fresherId);
    const buddy = findInCol('users', u => u.id === buddyId);
    if (fresher && buddy) EmailService.sendBuddyAssignment(fresher, buddy);
    return true;
  },
  getMyFreshers(buddyId) {
    const assignments = filterCol('buddyAssignments', b => b.buddyId === buddyId);
    return assignments.map(a => {
      const profile = findInCol('fresherProfiles', p => p.fresherId === a.fresherId);
      const user = findInCol('users', u => u.id === a.fresherId);
      return { ...a, profile, user };
    });
  }
};

/* ---- Credential Service ---- */
const CredentialService = {
  TYPES: ['Email Account','Slack','GitHub','Jira','VPN','Equipment'],
  STATUSES: ['pending','generating','generated','sent','acknowledged','active'],
  generatePassword() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*';
    return Array.from({length:12},()=>chars[Math.floor(Math.random()*chars.length)]).join('');
  },
  provision(fresherId) {
    const types = this.TYPES;
    types.forEach(type => {
      const existing = findInCol('credentials', c => c.fresherId === fresherId && c.type === type);
      if (!existing) {
        addToCol('credentials', { id:genId(), fresherId, type, username:`user_${fresherId}`, password:this.generatePassword(), status:'generated', provisionedAt:today(), acknowledgedAt:null });
      }
    });
    const fresher = findInCol('users', u => u.id === fresherId);
    if (fresher) EmailService.sendCredentialPackage(fresher);
    return true;
  },
  advanceStatus(credId) {
    const cred = findInCol('credentials', c => c.id === credId);
    if (!cred) return;
    const idx = this.STATUSES.indexOf(cred.status);
    if (idx < this.STATUSES.length - 1) updateInCol('credentials', credId, { status: this.STATUSES[idx+1] });
  },
  getFresherCreds(fresherId) { return filterCol('credentials', c => c.fresherId === fresherId); },
};

/* ---- Calendar Service ---- */
const CalendarService = {
  generateICS(meeting) {
    const start = new Date(`${meeting.date} ${meeting.time}`);
    const end = new Date(start.getTime() + meeting.duration * 60000);
    const fmt = d => d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
    return `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nUID:${genId()}@onboardflow\nDTSTART:${fmt(start)}\nDTEND:${fmt(end)}\nSUMMARY:${meeting.title}\nDESCRIPTION:${meeting.agenda||''}\nEND:VEVENT\nEND:VCALENDAR`;
  },
  downloadICS(meeting) {
    const ics = this.generateICS(meeting);
    const blob = new Blob([ics], {type:'text/calendar'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${meeting.title.replace(/\s+/g,'_')}.ics`;
    a.click(); URL.revokeObjectURL(url);
  },
  scheduleMeeting(data) {
    const mt = addToCol('meetings', { id:genId(), ...data, status:'scheduled' });
    const fresher = findInCol('users', u => u.id === data.fresherId);
    const buddy = findInCol('users', u => u.id === data.buddyId);
    if (fresher) EmailService.sendMeetingInvite(fresher.email, mt);
    if (buddy) EmailService.sendMeetingInvite(buddy.email, mt);
    this.downloadICS(mt);
    return mt;
  }
};

/* ---- Message Service ---- */
const MessageService = {
  send(from, to, subject, body) {
    const sender = findInCol('users', u => u.id === from);
    const recipient = findInCol('users', u => u.id === to);
    const msg = addToCol('messages', {
      id:genId(), from, to,
      fromName: sender ? sender.name : from,
      toName: recipient ? recipient.name : to,
      subject, body, date:today(), read:false, folder:'inbox'
    });
    // Add sent copy
    addToCol('messages', { ...msg, id:genId(), folder:'sent', read:true });
    EmailService.send(recipient?.email||to, subject, `<p>${body}</p>`);
    addToCol('notifications', { id:genId(), userId:to, type:'message', title:`New message from ${msg.fromName}`, desc:subject, read:false, date:today(), link:'inbox.html' });
    return msg;
  },
  getInbox(userId) { return filterCol('messages', m => m.to === userId && m.folder === 'inbox').sort((a,b)=>b.date.localeCompare(a.date)); },
  getSent(userId)  { return filterCol('messages', m => m.from === userId && m.folder === 'sent').sort((a,b)=>b.date.localeCompare(a.date)); },
  markRead(msgId)  { updateInCol('messages', msgId, { read:true }); },
  getUnreadCount(userId) { return filterCol('messages', m => m.to === userId && m.folder === 'inbox' && !m.read).length; },
};

/* ---- Warning Service ---- */
const WarningService = {
  evaluate(fresherId) {
    const profile = findInCol('fresherProfiles', p => p.fresherId === fresherId);
    if (!profile) return;
    const checkins = filterCol('wellnessCheckins', c => c.fresherId === fresherId).slice(-3);
    const lowWellness = checkins.filter(c => (c.mood+c.energy)/2 < 4).length >= 3;
    if (lowWellness) AlertService.create(fresherId,'low_wellness','high','Sustained Low Wellness','Wellness below threshold for 3 consecutive days.',['send_wellness_check','notify_buddy','ignore']);
    const tasks = filterCol('tasks', t => t.fresherId === fresherId && t.status === 'overdue');
    if (tasks.length >= 2) AlertService.create(fresherId,'task_overdue','medium','Multiple Overdue Tasks',`${tasks.length} tasks are overdue.`,['send_reminder','extend_deadline','escalate_hr']);
  }
};

/* ---- Intelligence Service ---- */
const IntelligenceService = {
  getEngagementScore(fresherId) {
    const user = findInCol('users', u => u.id === fresherId);
    const profile = findInCol('fresherProfiles', p => p.fresherId === fresherId);
    if (!user || !profile) return 0;
    const streakFactor = Math.min(1, (user.streak||0) / 30) * 0.4;
    const taskFactor = ((profile.tasksCompleted||0) / Math.max(1,profile.tasksTotal||1)) * 0.3;
    const wellnessFactor = ((profile.wellnessIndex||5) / 10) * 0.3;
    return Math.round((streakFactor + taskFactor + wellnessFactor) * 100);
  },
  getRiskScore(fresherId) {
    const profile = findInCol('fresherProfiles', p => p.fresherId === fresherId);
    if (!profile) return 0;
    const milestones = filterCol('milestones', m => m.fresherId === fresherId && m.status === 'upcoming');
    const missedFactor = milestones.length * 0.4;
    const checkins = filterCol('wellnessCheckins', c => c.fresherId === fresherId).slice(-7);
    const lowDays = checkins.filter(c => (c.mood||5) < 4).length;
    const lowWellnessFactor = lowDays * 0.3;
    const attempts = filterCol('quizAttempts', qa => qa.score < 70);
    const failFactor = Math.min(1, attempts.length / 3) * 0.3;
    return Math.round(Math.min(100, (missedFactor + lowWellnessFactor + failFactor) * 20));
  },
  getStrengths(profile) {
    const s = [];
    if ((profile.tasksCompleted||0)/(profile.tasksTotal||1) > 0.7) s.push('Strong task completion rate');
    if ((profile.wellnessIndex||0) >= 7) s.push('Excellent wellness & positive attitude');
    if ((profile.avgQuizScore||0) >= 75) s.push('Above-average learning performance');
    if ((profile.streakDays||0) > 10) s.push('Consistent daily engagement');
    return s.length ? s : ['Building foundation skills'];
  },
  getImprovements(profile) {
    const i = [];
    if ((profile.avgQuizScore||0) < 70) i.push('Quiz scores below passing threshold');
    if ((profile.wellnessIndex||10) < 5) i.push('Low wellness — may need additional support');
    if ((profile.tasksCompleted||0)/(profile.tasksTotal||1) < 0.5) i.push('Task completion needs improvement');
    return i.length ? i : ['Continue current momentum'];
  }
};

/* ---- Reports Service ---- */
const ReportService = {
  generateWeeklySummary(adminId) {
    const freshers = getCol('fresherProfiles');
    const alerts = AlertService.getAll();
    const html = `<h1>Weekly Onboarding Summary</h1>
      <h2>Freshers Overview</h2>
      <table border="1"><tr><th>Name</th><th>Department</th><th>Progress</th><th>Wellness</th><th>Risk</th></tr>
      ${freshers.map(f=>`<tr><td>${f.name}</td><td>${f.department}</td><td>${f.overallProgress}%</td><td>${f.wellnessIndex}</td><td>${f.riskLevel}</td></tr>`).join('')}
      </table>
      <h2>Active Alerts: ${alerts.length}</h2>`;
    addToCol('reports', { id:genId(), type:'weekly_summary', generatedAt:new Date().toISOString(), generatedBy:adminId, html });
    return html;
  },
};

/* ---- Current User Session ---- */
const Session = {
  get() {
    try { return JSON.parse(sessionStorage.getItem('onboardflow_user')); }
    catch(e) { return null; }
  },
  set(user) { sessionStorage.setItem('onboardflow_user', JSON.stringify(user)); },
  clear() { sessionStorage.removeItem('onboardflow_user'); }
};

/* ---- Auth ---- */
const Auth = {
  login(email, password, role) {
    const user = findInCol('users', u => u.email === email && u.password === password && u.role === role);
    if (user) { Session.set(user); return user; }
    return null;
  },
  logout() {
    Session.clear();
    window.location.href = 'index.html';
  },
  require(role) {
    const user = Session.get();
    if (!user) { window.location.href = 'index.html'; return null; }
    if (role && user.role !== role) { window.location.href = 'index.html'; return null; }
    return user;
  }
};

/* ---- Toast Utility ---- */
function showToast(type, title, msg, duration=4000) {
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]||'ℹ️'}</span>
    <div class="toast-content"><div class="toast-title">${title}</div>${msg?`<div class="toast-msg">${msg}</div>`:''}
    </div><button class="toast-close" onclick="this.closest('.toast').remove()">×</button>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('removing'); setTimeout(()=>toast.remove(),350); }, duration);
}
function createToastContainer() {
  const c = document.createElement('div'); c.id = 'toast-container'; document.body.appendChild(c); return c;
}

/* ---- Modal helpers ---- */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('active'); document.body.style.overflow='hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('active'); document.body.style.overflow=''; }
}
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => { m.classList.remove('active'); });
  document.body.style.overflow = '';
}

/* ---- Accordion ---- */
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      item.classList.toggle('open');
    });
  });
}

/* ---- Animated counter ---- */
function animateCounter(el, target, suffix='', duration=1200) {
  const start = 0;
  const startTime = performance.now();
  function update(time) {
    const progress = Math.min((time - startTime) / duration, 1);
    const eased = 1 - Math.pow(1-progress, 3);
    el.textContent = Math.round(start + (target - start) * eased) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ---- Debounce ---- */
function debounce(fn, delay=300) {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(()=>fn(...args), delay); };
}
