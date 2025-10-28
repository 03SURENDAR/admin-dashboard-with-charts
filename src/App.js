// ============================
// Sidebar Toggle
// ============================
const sidebar = document.querySelector('.sidebar');
const toggleSidebar = document.getElementById('toggleSidebar');
toggleSidebar.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// ============================
// Theme Toggle
// ============================
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// ============================
// Generate Charts
// ============================
const ctxSales = document.getElementById('salesChart');
const ctxUsers = document.getElementById('usersChart');

const salesChart = new Chart(ctxSales, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [{
      label: 'Sales',
      data: [12000, 19000, 3000, 5000, 20000, 30000, 45000, 60000],
      borderColor: '#4e73df',
      backgroundColor: 'rgba(78,115,223,0.2)',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});

const usersChart = new Chart(ctxUsers, {
  type: 'doughnut',
  data: {
    labels: ['North America', 'Europe', 'Asia', 'South America'],
    datasets: [{
      label: 'Users',
      data: [3000, 2500, 4000, 1500],
      backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e'],
      borderWidth: 0
    }]
  },
  options: {
    plugins: {
      legend: { position: 'bottom' }
    }
  }
});

// ============================
// Table Data
// ============================
const transactions = [
  { id: 101, customer: 'Alice Johnson', amount: '$350', status: 'Completed', date: '2025-10-25' },
  { id: 102, customer: 'Bob Smith', amount: '$120', status: 'Pending', date: '2025-10-26' },
  { id: 103, customer: 'Charlie Brown', amount: '$980', status: 'Failed', date: '2025-10-27' },
  { id: 104, customer: 'Diana Ross', amount: '$450', status: 'Completed', date: '2025-10-27' },
  { id: 105, customer: 'Evan Davis', amount: '$250', status: 'Completed', date: '2025-10-28' },
  { id: 106, customer: 'Fiona Green', amount: '$700', status: 'Pending', date: '2025-10-28' },
  { id: 107, customer: 'George Lee', amount: '$520', status: 'Completed', date: '2025-10-28' },
];

const tableBody = document.getElementById('transactionTable');
transactions.forEach(tx => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${tx.id}</td>
    <td>${tx.customer}</td>
    <td>${tx.amount}</td>
    <td><span class="status ${tx.status.toLowerCase()}">${tx.status}</span></td>
    <td>${tx.date}</td>
  `;
  tableBody.appendChild(row);
});

// ============================
// Animate Counters
// ============================
function animateCounter(id, end, duration = 2000, prefix = '') {
  const el = document.getElementById(id);
  let start = 0;
  const stepTime = Math.abs(Math.floor(duration / end));

  const timer = setInterval(() => {
    start += Math.ceil(end / 100);
    el.textContent = prefix + start.toLocaleString();
    if (start >= end) clearInterval(timer);
  }, stepTime);
}

animateCounter('totalUsers', 12450);
animateCounter('totalSales', 245800, 2000, '$');
animateCounter('totalRevenue', 1024000, 2000, '$');

// ============================
// Status Badge Colors
// ============================
const statuses = document.querySelectorAll('.status');
statuses.forEach(st => {
  if (st.textContent === 'Completed') st.style.color = '#1cc88a';
  if (st.textContent === 'Pending') st.style.color = '#f6c23e';
  if (st.textContent === 'Failed') st.style.color = '#e74a3b';
});
