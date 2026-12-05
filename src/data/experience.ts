export interface Role {
  when: string;
  title: string;
  company: string;
  highlights?: string[];
  tags?: string[];
  confidential?: true;
}

export const experience: Role[] = [
  { when: 'now', title: 'Senior Site Reliability Engineer', company: 'confidential company', confidential: true },
  {
    when: '2026',
    title: 'Senior Site Reliability Engineer',
    company: 'Kleinanzeigen',
    highlights: [
      'Kept critical data infrastructure available and fast, with monitoring and alerting in Grafana.',
      'Automated Airflow and Astronomer environments and integrated them with AWS and Databricks.',
      'Maintained the data platform’s Terraform repository.',
    ],
    tags: ['Terraform', 'Airflow', 'Astronomer', 'Databricks', 'Grafana', 'AWS'],
  },
  {
    when: '2021–2026',
    title: 'Senior DevOps Engineer',
    company: 'Adevinta',
    highlights: [
      'Built a self-service GitOps platform that provisions and manages 100+ AWS accounts and EKS clusters.',
      'Wrote a Kubernetes operator for Airflow that manages user resources and provisions AWS databases.',
      'Served as technical product manager for the big data product, including roadmap, on-call and SLAs.',
    ],
    tags: ['Kubernetes', 'Helm', 'ArgoCD', 'AWS', 'Go', 'Python', 'TypeScript'],
  },
  {
    when: '2021',
    title: 'Platform Engineer',
    company: 'Getir',
    highlights: ['Ran the data platform: Kubernetes, CI/CD, observability and AWS access.'],
    tags: ['Kubernetes', 'ArgoCD', 'AWS CDK', 'New Relic'],
  },
  {
    when: '2018–2021',
    title: 'Developer Advocate, then Client Developer Advocate',
    company: 'IBM',
    highlights: [
      'Technical focal for microservices in the Middle East and Africa.',
      'Organized Red Hat Blitz Day across six countries and gave keynotes on microservices and AI.',
    ],
    tags: ['OpenShift', 'Istio', 'Deep learning'],
  },
  {
    when: '2016–2018',
    title: 'Co-Founder',
    company: 'Uniwall',
    highlights: ['Took an app from scratch to production: backend, databases, web frontend and DevOps.'],
    tags: ['Node.js', 'React', 'Python', 'Docker'],
  },
  { when: '2016', title: 'Software Developer', company: 'eBrandValue' },
  { when: '2015–2016', title: 'Software Research Engineer', company: 'Cardtek Group' },
];
