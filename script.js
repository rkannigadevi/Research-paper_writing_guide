document.addEventListener('DOMContentLoaded', () => {
    // Tab switching logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.closest('.card');
            section.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            section.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const contentId = btn.getAttribute('data-tab');
            document.getElementById(contentId).classList.add('active');
        });
    });

    // Tooltip simulation
    const infoBtns = document.querySelectorAll('.info-btn');
    infoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.getAttribute('data-tooltip');
            alert(text);
        });
    });

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Methodology Accordion
    const algoSteps = document.querySelectorAll('.algo-step');
    algoSteps.forEach(step => {
        step.addEventListener('click', () => {
            const isActive = step.classList.contains('active');
            algoSteps.forEach(s => s.classList.remove('active'));
            if (!isActive) step.classList.add('active');
        });
    });

    // Results Chart
    const ctx = document.getElementById('resultsChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['VGG16', 'ResNet50', 'MobileNetV2', 'Proposed Model'],
                datasets: [{
                    label: 'Accuracy (%)',
                    data: [92.5, 94.1, 91.8, 98.2],
                    backgroundColor: [
                        'rgba(148, 163, 184, 0.6)',
                        'rgba(148, 163, 184, 0.6)',
                        'rgba(148, 163, 184, 0.6)',
                        'rgba(37, 99, 235, 0.8)'
                    ],
                    borderColor: [
                        '#94a3b8',
                        '#94a3b8',
                        '#94a3b8',
                        '#2563eb'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 80,
                        max: 100
                    }
                }
            }
        });
    }

    // Menu toggle for mobile
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.style.display = sidebar.style.display === 'block' ? 'none' : 'block';
        });
    }
});
