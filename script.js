const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');
const openBtn = document.getElementById('openSidebar');
const closeBtn = document.getElementById('closeSidebar');

// Function to close sidebar
closeBtn.addEventListener('click', () => {
    sidebar.classList.add('hidden');
    mainContent.classList.add('expanded');
});

// Function to open sidebar
openBtn.addEventListener('click', () => {
    sidebar.classList.remove('hidden');
    mainContent.classList.remove('expanded');
});

// Optional: Auto-close sidebar on mobile screens
if (window.innerWidth < 768) {
    sidebar.classList.add('hidden');
    mainContent.classList.add('expanded');
}