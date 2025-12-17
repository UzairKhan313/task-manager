# Task Management System - Backend

This is the backend for the Task Management System project. It uses **Node.js**, **Express**, **Prisma**, and **PostgreSQL**.

---

## Table of Contents

- [Requirements](#requirements)
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the Server](#running-the-server)
- [Available Scripts](#available-scripts)
- [API Endpoints](#api-endpoints)

---

## Requirements

- Node.js v18+
- PostgreSQL (or any compatible SQL database)
- npm or yarn

---

## Setup

1. Clone the repository:

```bash
git clone <your-repo-url>
cd <your-repo-folder>

```

## Run and Setup the Project

### install the dependencies

```
npm install

```

### Run this command to add types.

```
npx prisma generate

```

### Run the migration.

```
npx prisma migrate dev --name

```

## Environment Variable.

create .evn file and add the following variables.

```
DATABASE_URL="postgresql://postgres:admin@localhost:5432/task-manager?schema=public"
NODE_ENV='development'
JWT_SECRET="your-super-secret-jwt-key-change-this"
PORT=5000
```

## Run The Development Server

```
npm run dev

```
