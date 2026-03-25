# Scalability & Architectural Notes

## Current Architecture Overview

The project follows a **three-tier architecture**:
1. **Frontend Tier**: React + Vite (client-side)
2. **Backend Tier**: Express.js + Node.js (API server)
3. **Data Tier**: MongoDB (database)

### Current Limitations
- Single backend server
- Single MongoDB instance
- No caching layer
- No message queue
- Synchronous operations
- No rate limiting

---

## Scalability Strategies

### Phase 1: Vertical Scaling (Current → 10K users)

**What it means**: Making a single server more powerful

#### Implementation:
1. **Optimize Node.js**
   ```javascript
   // Use clustering to utilize all CPU cores
   const cluster = require('cluster');
   const os = require('os');
   
   if (cluster.isMaster) {
     for (let i = 0; i < os.cpus().length; i++) {
       cluster.fork();
     }
   } else {
     app.listen(PORT);
   }
   ```

2. **Database Optimization**
   ```javascript
   // With Mongoose connection pooling
   mongoose.connect(uri, {
     poolSize: 10,
     maxIdleTime: 30000
   });
   
   // Add database indexes (already in schema)
   taskSchema.index({ userId: 1, createdAt: -1 });
   ```

3. **Caching with Redis**
   ```javascript
   const redis = require('redis');
   const client = redis.createClient();
   
   // Cache task lists
   app.get('/tasks', async (req, res) => {
     const cacheKey = `tasks:${req.user.id}:p${req.query.page}`;
     const cached = await client.get(cacheKey);
     if (cached) return res.json(JSON.parse(cached));
     
     const tasks = await Task.find(...);
     await client.setEx(cacheKey, 300, JSON.stringify(tasks));
     res.json(tasks);
   });
   ```

4. **Query Optimization**
   - Implement database query caching
   - Use lean() for read-only queries
   - Implement pagination (already done)

---

### Phase 2: Horizontal Scaling (10K → 100K users)

**What it means**: Multiple servers behind a load balancer

#### Architecture:
```
                ┌─────────────────┐
                │   Nginx (Load   │
                │    Balancer)    │
                └────────┬────────┘
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
     ┌─────────┐   ┌─────────┐   ┌─────────┐
     │ Server  │   │ Server  │   │ Server  │
     │   #1    │   │   #2    │   │   #3    │
     └────┬────┘   └────┬────┘   └────┬────┘
          │             │             │
          └─────────────┼─────────────┘
                        │
                   ┌────▼────┐
                   │ MongoDB  │
                   │ Replica  │
                   │   Set    │
                   └──────────┘
```

#### Implementation:

1. **Load Balancer Setup (Nginx)**
   ```nginx
   upstream backend {
       server localhost:5000;
       server localhost:5001;
       server localhost:5002;
   }
   
   server {
       listen 80;
       server_name api.example.com;
       
       location /api/v1 {
           proxy_pass http://backend;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

2. **PM2 Clustering**
   ```bash
   npm install -g pm2
   pm2 start server.js -i max  # Start cluster on all CPU cores
   pm2 start server.js -i 3    # Or specific number of instances
   pm2 status
   pm2 logs
   ```

3. **Session Management**
   JWT tokens are stateless (already implemented) - no session affinity needed

4. **Database Replication**
   ```javascript
   // MongoDB Replica Set
   const mongoUri = 'mongodb://host1:27017,host2:27017,host3:27017/?replicaSet=rs0';
   ```

---

### Phase 3: Microservices Architecture (100K → 1M users)

#### Service Decomposition:

```
┌──────────────────────────────────────────┐
│          API Gateway                     │
│   (Rate limiting, Auth, Routing)         │
└──────────────┬───────────────────────────┘
               │
       ┌───────┼────────┬─────────────┐
       ▼       ▼        ▼             ▼
   ┌────────┐┌────────┐┌──────────┐┌──────────┐
   │ Auth   ││ User   ││ Task     ││Notification
   │Service ││Service ││Service   ││Service
   └────────┘└────────┘└──────────┘└──────────┘
       │       │        │             │
       └───────┴────────┴─────────────┘
               │
         ┌─────────────┐
         │Message Queue│(RabbitMQ/Kafka)
         │   Layer     │
         └─────────────┘
               │
       ┌───────┼───────┬─────────┐
       ▼       ▼       ▼         ▼
   ┌───────┐┌─────┐┌─────────┐┌───────┐
   │Auth DB││User DB││Task DB  ││Cache  │
   │MongoDB││MongoDB││MongoDB  ││Redis  │
   └───────┘└─────┘└─────────┘└───────┘
```

#### Services:

1. **Auth Service**
   - JWT validation
   - User registration/login
   - Token refresh

2. **User Service**
   - User profiles
   - User management
   - Role management

3. **Task Service**
   - CRUD operations
   - Task filtering
   - Pagination

4. **Notification Service**
   - Email notifications
   - Task updates
   - Async processing

#### Communication:
```javascript
// Event-driven communication
const amqp = require('amqplib');

// Publish event
async function publishTaskCreated(task) {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();
  ch.assertExchange('tasks', 'topic');
  ch.publish('tasks', 'created', Buffer.from(JSON.stringify(task)));
}

// Subscribe to events
async function subscribeToTaskUpdates() {
  const conn = await amqp.connect('amqp://localhost');
  const ch = await conn.createChannel();
  const q = await ch.assertQueue('notification-queue');
  ch.bindQueue(q.queue, 'tasks', 'updated');
}
```

---

### Phase 4: Advanced Scaling (1M+ users)

#### 1. **Data Partitioning (Sharding)**
```javascript
// Example: Shard by userId
const shardKey = userId % numberOfShards;
const dbConnection = shards[shardKey];
// Query from specific shard
```

#### 2. **CQRS Pattern (Command Query Responsibility Segregation)**
- Separate write and read models
- Eventual consistency

#### 3. **Event Sourcing**
- Store all events
- Reconstruct state from events
- Audit trail built-in

#### 4. **Graph Database**
- For complex relationships
- Friend networks
- Tag hierarchies

---

## Caching Strategy

### Multi-Layer Caching:

```
User Request
    ↓
┌─────────────────┐
│ Browser Cache   │ (Frontend)
└────────┬────────┘
         ↓ (Cache miss)
┌─────────────────┐
│ CDN Layer       │ (Static assets)
└────────┬────────┘
         ↓ (Cache miss)
┌─────────────────┐
│ Redis Cache     │ (API responses)
└────────┬────────┘
         ↓ (Cache miss)
┌─────────────────┐
│ MongoDB Cache   │ (Indexes)
└────────┬────────┘
         ↓ (Cache miss)
┌─────────────────┐
│ Database Query  │ (Expensive)
└─────────────────┘
```

### Implementation:
```javascript
const redis = require('redis');
const client = redis.createClient();

// Cache with TTL
async function getCachedTasks(userId) {
  const cached = await client.get(`tasks:${userId}`);
  if (cached) return JSON.parse(cached);
  
  const tasks = await Task.find({ userId });
  await client.setEx(`tasks:${userId}`, 300, JSON.stringify(tasks)); // 5 min TTL
  return tasks;
}

// Invalidate cache on update
async function updateTask(id, data) {
  const task = await Task.findByIdAndUpdate(id, data);
  await client.del(`tasks:${task.userId}`); // Invalidate cache
  return task;
}
```

---

## Rate Limiting & Throttling

### Implementation with express-ratelimit:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/v1/', limiter);

// Stricter limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 attempts
  skipSuccessfulRequests: true,
});

app.use('/api/v1/auth/', authLimiter);
```

---

## Monitoring & Observability

### Application Performance Monitoring (APM):

```javascript
const newrelic = require('newrelic');
// OR
const apm = require('elastic-apm-node');

// Custom metrics
apm.captureCustomMetric('tasks.created', 1);

// Error tracking
try {
  // operation
} catch (error) {
  apm.captureException(error);
}
```

### Logging:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

logger.info('Task created', { taskId, userId });
logger.error('Database error', { error: err });
```

### Metrics Collection:
```javascript
// Prometheus metrics
const prometheus = require('prom-client');

const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests',
});

app.use((req, res, next) => {
  const timer = httpRequestDuration.startTimer();
  res.on('finish', () => timer());
  next();
});
```

---

## Database Optimization

### Indexing Strategy:
```javascript
// Already implemented
taskSchema.index({ userId: 1, createdAt: -1 });
userSchema.index({ email: 1 });

// Additional indexes for scaling
taskSchema.index({ status: 1 });
taskSchema.index({ userId: 1, status: 1 });
userSchema.index({ role: 1 });
```

### Query Optimization:
```javascript
// Use projection to reduce data transfer
Task.find({ userId })
  .select('title status createdAt') // Only needed fields
  .lean() // Return plain JS objects (faster)
  .limit(10)
  .sort({ createdAt: -1 });

// Use aggregation for complex queries
Task.aggregate([
  { $match: { userId: ObjectId(userId) } },
  { $group: { _id: '$status', count: { $sum: 1 } } },
  { $sort: { count: -1 } }
]);
```

---

## Deployment Infrastructure

### Docker & Kubernetes:

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .

EXPOSE 5000
CMD ["node", "server.js"]
```

```yaml
# Kubernetes Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: task-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: task-api
  template:
    metadata:
      labels:
        app: task-api
    spec:
      containers:
      - name: api
        image: task-api:1.0.0
        ports:
        - containerPort: 5000
        resources:
          requests:
            cpu: "250m"
            memory: "256Mi"
          limits:
            cpu: "500m"
            memory: "512Mi"
        livenessProbe:
          httpGet:
            path: /api/v1/health
            port: 5000
          initialDelaySeconds: 30
          periodSeconds: 10
```

---

## Performance Benchmarks

### Current Setup:
- **Throughput**: ~100 requests/sec (single server)
- **Latency**: P95 < 100ms (local)
- **Concurrent Users**: ~500 (single server)

### After Horizontal Scaling (3 servers):
- **Throughput**: ~300 requests/sec
- **Latency**: P95 < 100ms (with load balancer)
- **Concurrent Users**: ~1500

### After Microservices:
- **Throughput**: ~1000 requests/sec
- **Latency**: P95 < 50ms (with caching)
- **Concurrent Users**: ~5000+

---

## Migration Path

### Year 1: MVP to 10K Users
1. Vertical scaling (more RAM/CPU)
2. Database indexing ✓
3. Query optimization
4. Basic Redis caching

### Year 2: 10K to 100K Users
1. Horizontal scaling (load balancer)
2. MongoDB replica set
3. Advanced caching strategy
4. Rate limiting

### Year 3: 100K to 1M Users
1. Microservices architecture
2. Message queue (RabbitMQ/Kafka)
3. CQRS pattern
4. Full monitoring stack

### Year 4: 1M+ Users
1. Sharding strategy
2. Event sourcing
3. Global CDN
4. Advanced caching (multi-region)

---

## Cost Optimization

### Current (Monolithic):
- 1 server: $50-100/month
- MongoDB: $0 (local) or $9/month (Atlas free)
- Total: ~$50-109/month

### After Horizontal Scaling:
- 3 servers: $150-300/month
- MongoDB replica: $57/month (Atlas paid)
- Redis: $15/month
- Total: ~$222-372/month

### With Microservices:
- 6 servers (2 per service): $300-600/month
- Multiple databases: $100-200/month
- Message queue: $50-100/month
- Monitoring: $50-100/month
- Total: ~$500-1000/month

---

## Conclusion

This project is designed to grow from startup to enterprise scale:
1. **Start simple**: Monolithic, single database
2. **Scale vertically**: Optimize existing infrastructure
3. **Scale horizontally**: Add servers behind load balancer
4. **Decompose**: Microservices for extreme scale
5. **Optimize**: Caching, databases, monitoring at each stage

Each phase reuses existing code while adding infrastructure improvements.

---

Last Updated: January 2024
