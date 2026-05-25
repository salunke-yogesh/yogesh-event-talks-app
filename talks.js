const talks = [
    {
        id: 'talk1',
        title: 'Introduction to Cloud Build',
        speakers: ['Alice Smith'],
        category: ['Cloud', 'CI/CD'],
        duration: 60, // minutes
        description: 'A comprehensive overview of Google Cloud Build and its capabilities.',
    },
    {
        id: 'talk2',
        title: 'Advanced Kubernetes Deployments',
        speakers: ['Bob Johnson', 'Carol White'],
        category: ['Kubernetes', 'Deployment', 'DevOps'],
        duration: 60,
        description: 'Dive deep into advanced deployment strategies for Kubernetes clusters.',
    },
    {
        id: 'talk3',
        title: 'Serverless Functions with Node.js',
        speakers: ['David Green'],
        category: ['Serverless', 'Node.js'],
        duration: 60,
        description: 'Learn how to build and deploy serverless functions using Node.js.',
    },
    {
        id: 'talk4',
        title: 'Observability in Distributed Systems',
        speakers: ['Eve Black'],
        category: ['Observability', 'Monitoring'],
        duration: 60,
        description: 'Explore tools and techniques for effective observability in complex distributed architectures.',
    },
    {
        id: 'talk5',
        title: 'Securing Your Cloud Native Applications',
        speakers: ['Frank Blue', 'Grace Red'],
        category: ['Security', 'Cloud Native'],
        duration: 60,
        description: 'Best practices for securing applications in a cloud-native environment.',
    },
    {
        id: 'talk6',
        title: 'CI/CD Pipelines with GitHub Actions',
        speakers: ['Heidi Brown'],
        category: ['CI/CD', 'GitHub'],
        duration: 60,
        description: 'Building robust continuous integration and deployment pipelines using GitHub Actions.',
    },
];

module.exports = talks;
