const curriculumDatabase = {
    'machine learning': {
        courses: [
            'Introduction to Machine Learning',
            'Deep Learning Fundamentals',
            'Natural Language Processing',
            'Machine Learning Systems Design',
            'Advanced Deep Learning',
            'AI for Computer Vision',
            'Reinforcement Learning',
            'Ethics and AI',
            'AI for Time Series Analysis',
            'NLP Advanced Topics',
            'AI for Healthcare',
            'AI Project Workshop & Capstone'
        ],
        topics: {
            'Introduction to Machine Learning': ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Model Evaluation Metrics', 'Bias-Variance Tradeoff', 'Overfitting and Underfitting', 'Feature Selection & Engineering'],
            'Deep Learning Fundamentals': ['Neural Networks', 'Activation Functions', 'Backpropagation', 'Convolutional Neural Networks (CNN)', 'Recurrent Neural Networks (RNN)', 'Long Short-Term Memory (LSTM)', 'Generative Adversarial Networks (GAN)'],
            'Natural Language Processing': ['Text Preprocessing', 'Tokenization', 'Stemming & Lemmatization', 'Bag of Words', 'TF-IDF', 'Word Embeddings', 'Sequence Labeling', 'Sentiment Analysis', 'Text Classification'],
            'Machine Learning Systems Design': ['Distributed Computing', 'MapReduce', 'Spark', 'Cloud Platforms (AWS, Google Cloud, Azure)', 'Data Pipelines and ETL Tools'],
            'Advanced Deep Learning': ['Deep Convolutional Networks (DCN)', 'RNN Architectures (LSTM, GRU)', 'Transformers', 'BERT', 'GPT-2', 'Neural Architecture Search (NAS)'],
            'AI for Computer Vision': ['Image Classification', 'Object Detection', 'YOLO', 'Faster R-CNN', 'Semantic Segmentation', '3D Object Detection', 'CNN for Computer Vision'],
            'Reinforcement Learning': ['Markov Decision Processes (MDP)', 'Q-Learning', 'SARSA', 'Deep Reinforcement Learning (DQN)', 'Policy Gradients', 'Actor-Critic Methods'],
            'Ethics and AI': ['Bias in Machine Learning', 'Fairness', 'Accountability', 'Privacy Preservation Techniques (Differential Privacy)', 'AI Governance', 'Ethical Frameworks'],
            'AI for Time Series Analysis': ['Time Series Forecasting (ARIMA, SARIMA)', 'Prophet', 'LSTM for Time Series', 'Anomaly Detection in Time Series'],
            'NLP Advanced Topics': ['Sentiment Analysis', 'Topic Modeling (LDA)', 'Named Entity Recognition (NER)', 'Part-of-Speech Tagging', 'Deep Learning for NLP (Transformers)'],
            'AI for Healthcare': ['Medical Image Analysis', 'Disease Diagnosis', 'Predictive Modeling for Patient Outcomes', 'NLP in Electronic Health Records'],
            'AI Project Workshop & Capstone': ['Project Proposal', 'Development and Presentation', 'Peer Review and Feedback', 'Capstone Project Presentations']
        }
    },
    'web development': {
        courses: ['HTML & CSS Fundamentals', 'JavaScript Essentials', 'React.js', 'Node.js & Express', 'Database Design', 'Full Stack Development', 'API Development', 'DevOps Basics', 'Web Security', 'Progressive Web Apps', 'Cloud Deployment', 'Capstone Project'],
        topics: {
            'HTML & CSS Fundamentals': ['HTML5 Semantic Elements', 'CSS Grid & Flexbox', 'Responsive Design', 'CSS Animations', 'Forms and Validation'],
            'JavaScript Essentials': ['ES6+ Features', 'DOM Manipulation', 'Event Handling', 'Async/Await', 'Promises', 'Fetch API'],
            'React.js': ['Components & Props', 'State Management', 'Hooks', 'Context API', 'React Router', 'Redux'],
            'Node.js & Express': ['Server-side JavaScript', 'Express Framework', 'Middleware', 'RESTful APIs', 'Authentication', 'Error Handling'],
            'Database Design': ['SQL Databases', 'NoSQL Databases', 'MongoDB', 'PostgreSQL', 'Database Modeling', 'Indexing'],
            'Full Stack Development': ['MERN Stack', 'Integration', 'State Management', 'Authentication', 'Authorization', 'Testing'],
            'API Development': ['REST APIs', 'GraphQL', 'API Documentation', 'Rate Limiting', 'Versioning', 'Security'],
            'DevOps Basics': ['Git & GitHub', 'CI/CD Pipelines', 'Docker', 'Kubernetes Basics', 'Monitoring', 'Logging'],
            'Web Security': ['HTTPS & SSL', 'OWASP Top 10', 'XSS Prevention', 'CSRF Protection', 'SQL Injection', 'Security Headers'],
            'Progressive Web Apps': ['Service Workers', 'Offline Functionality', 'Push Notifications', 'App Manifest', 'Caching Strategies'],
            'Cloud Deployment': ['AWS Services', 'Heroku', 'Netlify', 'Vercel', 'Domain Management', 'SSL Certificates'],
            'Capstone Project': ['Project Planning', 'Development', 'Testing', 'Deployment', 'Presentation', 'Documentation']
        }
    },
    'data science': {
        courses: ['Python for Data Science', 'Statistics & Probability', 'Data Visualization', 'Machine Learning Basics', 'Advanced ML Algorithms', 'Big Data Technologies', 'Data Engineering', 'Deep Learning', 'Time Series Analysis', 'NLP for Data Science', 'Business Intelligence', 'Capstone Project'],
        topics: {
            'Python for Data Science': ['NumPy', 'Pandas', 'Data Manipulation', 'File I/O', 'Data Cleaning', 'Regular Expressions'],
            'Statistics & Probability': ['Descriptive Statistics', 'Inferential Statistics', 'Hypothesis Testing', 'Distributions', 'Regression Analysis', 'Correlation'],
            'Data Visualization': ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau Basics', 'Dashboard Design', 'Storytelling with Data'],
            'Machine Learning Basics': ['Supervised Learning', 'Unsupervised Learning', 'Model Evaluation', 'Cross-Validation', 'Feature Engineering', 'Scikit-learn'],
            'Advanced ML Algorithms': ['Ensemble Methods', 'Random Forests', 'Gradient Boosting', 'XGBoost', 'SVM', 'Neural Networks Intro'],
            'Big Data Technologies': ['Hadoop Basics', 'Spark', 'PySpark', 'Distributed Computing', 'Data Lakes', 'ETL Processes'],
            'Data Engineering': ['Data Pipelines', 'Apache Airflow', 'Data Warehousing', 'SQL Optimization', 'Cloud Storage', 'Data Quality'],
            'Deep Learning': ['Neural Networks', 'TensorFlow', 'Keras', 'CNN', 'RNN', 'Transfer Learning'],
            'Time Series Analysis': ['ARIMA', 'SARIMA', 'Prophet', 'Forecasting', 'Anomaly Detection', 'Seasonality'],
            'NLP for Data Science': ['Text Processing', 'Sentiment Analysis', 'Topic Modeling', 'Word Embeddings', 'Text Classification', 'Named Entity Recognition'],
            'Business Intelligence': ['KPI Metrics', 'Dashboard Design', 'Reporting', 'A/B Testing', 'Funnel Analysis', 'Cohort Analysis'],
            'Capstone Project': ['Problem Definition', 'Data Collection', 'Analysis', 'Model Development', 'Presentation', 'Deployment']
        }
    }
};

let currentCurriculum = null;

document.getElementById('curriculumForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const skill = document.getElementById('skill').value.trim().toLowerCase();
    const level = document.getElementById('level').value;
    const semesters = parseInt(document.getElementById('semesters').value);
    const weeklyHours = document.getElementById('weekly_hours').value || '20-25';
    const industryFocus = document.getElementById('industry_focus').value || 'General Tech';
    
    if (!skill || !level || !semesters) {
        alert('Please fill in all required fields');
        return;
    }
    
    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').style.display = 'none';
    
    setTimeout(() => {
        currentCurriculum = generateCurriculum(skill, level, semesters, weeklyHours, industryFocus);
        displayCurriculum(currentCurriculum);
        
        document.getElementById('loading').style.display = 'none';
        document.getElementById('results').style.display = 'block';
        
        document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
});

function generateCurriculum(skill, level, semesters, weeklyHours, industryFocus) {
    let skillData = curriculumDatabase[skill] || curriculumDatabase['machine learning'];
    
    const coursesPerSemester = Math.ceil(skillData.courses.length / semesters);
    const curriculum = {
        skill: skill.charAt(0).toUpperCase() + skill.slice(1),
        level: level,
        semesters: semesters,
        weekly_hours: weeklyHours,
        industry_focus: industryFocus,
        capstone_project: `Complete ${skill} Capstone Project`,
        semesterData: []
    };
    
    let courseIndex = 0;
    for (let sem = 1; sem <= semesters; sem++) {
        const semesterCourses = [];
        const coursesThisSemester = Math.min(coursesPerSemester, skillData.courses.length - courseIndex);
        
        for (let i = 0; i < coursesThisSemester && courseIndex < skillData.courses.length; i++) {
            const courseName = skillData.courses[courseIndex];
            const topics = skillData.topics[courseName] || ['Core Concepts', 'Practical Applications', 'Project Work'];
            
            semesterCourses.push({
                name: courseName,
                code: `${skill.substring(0, 2).toUpperCase()}${(sem * 100) + i + 1}`,
                credits: 4,
                description: `In-depth study of ${courseName.toLowerCase()} concepts and techniques.`,
                topics: topics
            });
            
            courseIndex++;
        }
        
        curriculum.semesterData.push({
            semester: sem,
            courses: semesterCourses
        });
    }
    
    return curriculum;
}

function displayCurriculum(curriculum) {
    const title = `${curriculum.skill} Learning Plan`;
    document.getElementById('curriculumTitle').textContent = title;
    
    const contentDiv = document.getElementById('curriculumContent');
    contentDiv.innerHTML = '';
    
    curriculum.semesterData.forEach((semData, index) => {
        const semesterDiv = document.createElement('div');
        semesterDiv.className = 'semester';
        
        const headerDiv = document.createElement('div');
        headerDiv.className = 'semester-header';
        headerDiv.innerHTML = `<h3>📚 Semester ${semData.semester}: ${semData.courses.length} Courses</h3><span class="toggle">▼</span>`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'semester-content';
        contentDiv.style.display = index === 0 ? 'grid' : 'none';
        
        semData.courses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-header">
                    <div class="course-title">${course.name}</div>
                    <div class="course-code">${course.code}</div>
                </div>
                <div class="course-info">
                    <span>📚 ${course.credits} Credits</span>
                    <span>⏱️ 3h/week</span>
                </div>
                <div class="course-description">${course.description}</div>
                <div class="topics">
                    ${course.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
                </div>
            `;
            contentDiv.appendChild(courseCard);
        });
        
        headerDiv.addEventListener('click', () => {
            const isOpen = contentDiv.style.display === 'grid';
            contentDiv.style.display = isOpen ? 'none' : 'grid';
            headerDiv.querySelector('.toggle').textContent = isOpen ? '▼' : '▲';
        });
        
        semesterDiv.appendChild(headerDiv);
        semesterDiv.appendChild(contentDiv);
        document.getElementById('curriculumContent').appendChild(semesterDiv);
    });
}

function downloadPDF() {
    if (!currentCurriculum) return;
    alert('PDF download: Please print this page as PDF using Ctrl+P or Cmd+P');
}

function downloadJSON() {
    if (!currentCurriculum) return;
    
    const dataStr = JSON.stringify(currentCurriculum, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `curriculum_${currentCurriculum.skill}_${Date.now()}.json`;
    link.click();
}

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});