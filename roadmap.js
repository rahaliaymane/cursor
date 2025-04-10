class Roadmap {
    constructor() {
        this.levels = [
            {
                name: 'Starting Grid',
                icon: 'fas fa-flag-checkered',
                description: 'Foundational DevOps Concepts',
                details: [
                    'Version Control',
                    'Linux Basics',
                    'Cloud Intro',
                    'Basic Scripting',
                    'CI/CD Concepts'
                ],
                position: 'start'
            },
            {
                name: 'First Corner',
                icon: 'fas fa-arrow-right',
                description: 'Infrastructure & Automation',
                details: [
                    'Docker',
                    'Terraform',
                    'Ansible',
                    'Cloud Basics',
                    'Monitoring'
                ],
                position: 'first-corner'
            },
            {
                name: 'Back Straight',
                icon: 'fas fa-arrow-right',
                description: 'Cloud & Container Orchestration',
                details: [
                    'Kubernetes',
                    'Cloud Services',
                    'CI/CD Pipeline',
                    'Security',
                    'Performance'
                ],
                position: 'back-straight'
            },
            {
                name: 'Final Corner',
                icon: 'fas fa-arrow-right',
                description: 'Advanced DevOps Practices',
                details: [
                    'Microservices',
                    'Service Mesh',
                    'Observability',
                    'Disaster Recovery',
                    'Scaling'
                ],
                position: 'final-corner'
            },
            {
                name: 'Finish Line',
                icon: 'fas fa-flag-checkered',
                description: 'DevOps Leadership',
                details: [
                    'Transformation',
                    'Leadership',
                    'Security',
                    'Cost Optimization',
                    'Architecture'
                ],
                position: 'finish'
            }
        ];

        this.currentLevel = 0;
        this.init();
    }

    init() {
        this.createRoadmap();
        this.setupEventListeners();
    }

    createRoadmap() {
        const roadmapContainer = document.createElement('div');
        roadmapContainer.className = 'roadmap-section';
        roadmapContainer.innerHTML = `
            <h2 class="roadmap-title text-gradient">DevOps Race Track</h2>
            <div class="roadmap-container">
                <div class="roadmap-track">
                    <div class="roadmap-path">
                        <div class="track-line start-to-first"></div>
                        <div class="track-line first-to-back"></div>
                        <div class="track-line back-to-final"></div>
                        <div class="track-line final-to-finish"></div>
                    </div>
                </div>
            </div>
        `;

        const path = roadmapContainer.querySelector('.roadmap-path');
        
        this.levels.forEach((level, index) => {
            const levelElement = document.createElement('div');
            levelElement.className = `roadmap-level ${level.position} ${index === 0 ? 'completed' : ''}`;
            levelElement.innerHTML = `
                <i class="${level.icon}"></i>
                <h3>${level.name}</h3>
                <p>${level.description}</p>
                <div class="roadmap-level-details">
                    <ul>
                        ${level.details.map(detail => `
                            <li>${detail}</li>
                        `).join('')}
                    </ul>
                </div>
            `;
            levelElement.dataset.index = index;
            path.appendChild(levelElement);
        });

        document.querySelector('.smooth-scroll').appendChild(roadmapContainer);
    }

    setupEventListeners() {
        document.querySelectorAll('.roadmap-level').forEach(level => {
            level.addEventListener('click', () => {
                const index = parseInt(level.dataset.index);
                if (index >= this.currentLevel) {
                    this.updateProgress(index);
                }
            });
        });
    }

    updateProgress(targetIndex) {
        const levels = document.querySelectorAll('.roadmap-level');
        const trackLines = document.querySelectorAll('.track-line');
        
        levels.forEach((level, index) => {
            if (index <= targetIndex) {
                level.classList.add('completed');
            } else {
                level.classList.remove('completed');
            }
        });

        trackLines.forEach((line, index) => {
            if (index < targetIndex) {
                line.style.background = 'var(--accent-color)';
            } else {
                line.style.background = 'var(--border-color)';
            }
        });

        this.currentLevel = targetIndex;
    }
}

// Initialize the roadmap when the page loads
window.addEventListener('load', () => {
    new Roadmap();
}); 