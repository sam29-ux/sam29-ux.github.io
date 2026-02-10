
import { LogStatus, LogEntry, VlogEntry, KBArticle, InstagramPost } from './types';

export const LOG_DATA: LogEntry[] = [
  {
    id: '1',
    timestamp: '2024-05-24 14:32:01',
    status: LogStatus.RESOLVED,
    title: 'Intermittent Latency in EU-West Cluster',
    description: 'Investigated a spike in p99 latency. Root cause: API Gateway rate limiter misconfiguration during rollout.',
    tags: ['networking', 'k8s', 'gateway']
  },
  {
    id: '2',
    timestamp: '2024-05-24 11:15:45',
    status: LogStatus.DEBUGGING,
    title: 'Memory Leak in Webhook Processor',
    description: 'Monitoring heap usage. Suspicion: Unclosed TCP connections in the retry-logic worker pool.',
    tags: ['node.js', 'memory-leak']
  },
  {
    id: '3',
    timestamp: '2024-05-23 09:44:12',
    status: LogStatus.INVESTIGATING,
    title: 'Failed Webhook Delivery to Client X',
    description: 'Receiving 403 Forbidden from client endpoint despite correct headers. Checking TLS certificate version compatibility.',
    tags: ['webhook', 'security']
  },
  {
    id: '4',
    timestamp: '2024-05-22 18:20:00',
    status: LogStatus.MONITORING,
    title: 'Database Migration Rollout',
    description: 'Executing zero-downtime schema migration for the customer-identity service. Replication lag is steady.',
    tags: ['postgresql', 'migration']
  },
  {
    id: '5',
    timestamp: '2024-05-21 10:05:30',
    status: LogStatus.RESOLVED,
    title: 'DNS Propagation delay for custom domains',
    description: 'Resolved issue where new custom domains were taking > 4 hours to propagate. Updated TTL values in Route53.',
    tags: ['dns', 'aws']
  },
  {
    id: '6',
    timestamp: '2024-05-20 22:15:00',
    status: LogStatus.MONITORING,
    title: 'Security Patching for CVE-2024-XXXX',
    description: 'System-wide rollout of patches for critical vulnerability in OpenSSL. Performance impact is negligible.',
    tags: ['security', 'linux']
  }
];

export const VLOG_DATA: VlogEntry[] = [
  {
    id: 'v1',
    title: 'Debugging Distributed Systems with OpenTelemetry',
    description: 'A deep dive into tracing requests across microservices using Jaeger and OTel collectors.',
    thumbnail: 'https://picsum.photos/seed/v1/800/450',
    duration: '14:22',
    views: '1.2k',
    date: 'May 12, 2024',
    videoUrl: '#'
  },
  {
    id: 'v2',
    title: 'Postmortem: The Great DNS Outage of April',
    description: 'Analyzing what went wrong when our primary nameserver configuration drifted from the backup.',
    thumbnail: 'https://picsum.photos/seed/v2/800/450',
    duration: '22:05',
    views: '3.4k',
    date: 'Apr 28, 2024',
    videoUrl: '#'
  },
  {
    id: 'v3',
    title: 'Why I Prefer gRPC over REST for Internal APIs',
    description: 'Comparing performance, type safety, and developer experience in high-throughput environments.',
    thumbnail: 'https://picsum.photos/seed/v3/800/450',
    duration: '09:45',
    views: '850',
    date: 'Apr 15, 2024',
    videoUrl: '#'
  }
];

export const KB_DATA: KBArticle[] = [
  {
    id: 'kb1',
    category: 'NETWORKING',
    title: 'Optimizing Nginx for High Concurrent Connections',
    content: 'Standard Nginx configurations often fail under load. Key parameters to tune include worker_connections, keepalive_timeout, and multi_accept. For high-traffic support environments, consider tuning the backlog of the listen socket to prevent SYN drops.',
    updatedAt: '2024-05-10'
  },
  {
    id: 'net-1',
    category: 'NETWORKING',
    title: 'BGP Path Selection & Support Troubleshooting',
    content: 'Understanding the BGP hierarchy is crucial when debugging cross-regional latency. If traffic is taking a sub-optimal path, check Local Preference and MED values. Often, "flapping" routes are suppressed by route dampening, leading to intermittent reachability issues.',
    updatedAt: '2024-05-20'
  },
  {
    id: 'net-2',
    category: 'NETWORKING',
    title: 'TCP Zero Window & Flow Control issues',
    content: 'When a client reports slow uploads despite high bandwidth, look for TCP Zero Window packets in Wireshark. This indicates the receiver buffer is full. In Support Engineering, this often correlates with backend processing bottlenecks or storage I/O wait.',
    updatedAt: '2024-05-22'
  },
  {
    id: 'net-3',
    category: 'NETWORKING',
    title: 'QUIC vs TCP: Performance in Lossy Networks',
    content: 'QUIC (HTTP/3) solves the Head-of-Line blocking problem found in TCP. By using UDP and per-stream flow control, QUIC maintains higher throughput in 5G/Mobile environments where packet loss is frequent. Migrating legacy APIs to H3 can reduce p99 latency by 30% in these conditions.',
    updatedAt: '2024-05-24'
  },
  {
    id: 'kb2',
    category: 'SECURITY',
    title: 'Handling TLS Handshake Failures',
    content: 'When debugging SSL/TLS, always verify the certificate chain. Common issues include missing intermediate certificates and cipher suite mismatch. Use "openssl s_client -connect" to inspect the handshake process in real-time.',
    updatedAt: '2024-05-05'
  },
  {
    id: 'kb3',
    category: 'INFRASTRUCTURE',
    title: 'Ephemeral Environments with GitHub Actions',
    content: 'Using PR-triggered workflows to spin up dedicated environments for manual testing and QA before merge. This utilizes Kubernetes namespaces and dynamic ingress routing.',
    updatedAt: '2024-04-20'
  },
  {
    id: 'kb4',
    category: 'DATABASES',
    title: 'PostgreSQL Vacuum Strategies',
    content: 'Autovacuum is great but not always enough for high-write tables. Learn how to tune vacuum_cost_limit and scale vacuum_scale_factor to prevent transaction ID wraparound and bloat.',
    updatedAt: '2024-05-24'
  },
  {
    id: 'kb5',
    category: 'DEVOPS',
    title: 'ArgoCD Sync Policies in Production',
    content: 'Automated sync is risky without proper self-healing and pruning configs. Discover best practices for large-scale GitOps rollouts.',
    updatedAt: '2024-05-25'
  }
];

export const INSTAGRAM_DATA: InstagramPost[] = [
  {
    id: 'ig1',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    caption: 'Late night server room aesthetic. 💻 #ServerLife #TechSupport #Engineering',
    likes: '245',
    comments: '12',
    date: '2 DAYS AGO'
  },
  {
    id: 'ig2',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    caption: 'Clean desk, clean code. Ready for a weekend of debugging! ☕️ #DeveloperLife #Workspace',
    likes: '1.2k',
    comments: '45',
    date: '5 DAYS AGO'
  },
  {
    id: 'ig3',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    caption: 'Finally got that distributed lock issue resolved! 🎉 #SystemArchitecture #DistributedSystems',
    likes: '890',
    comments: '28',
    date: '1 WEEK AGO'
  },
  {
    id: 'ig4',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800',
    caption: 'Binary is the only language I speak fluently. #Coding #HackerEthos',
    likes: '560',
    comments: '15',
    date: '2 WEEKS AGO'
  }
];
