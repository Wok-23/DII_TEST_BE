## Using Environment & Documentation Refrence

1. [Framework ExpressJS](https://expressjs.com/)
2. [ORM Squelize CLI](https://sequelize.org/docs/v7/cli/)
3. [Database PostgreSQL]()

## Express Setup

### Install Dependencies

```
npm install
```

### Create file .env

```
APP_NAME="APP_NAME"
APP_PORT=3000
BASE_URL=localhost
APP_MODE=development

JWT_SECRET = your_key
JWT_SECRET_ACCESS = your_key

MAIL_HOST=""
MAIL_PORT=465
MAIL_FROM=""
MAIL_PASSWORD=""
```

### Start Project

```
npm start
```

## Squelize Setup

### Edit file ./src/database/config/config.json

```
{
  "development": {
    "username": "root",
    "password": null,
    "database": "database_development",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

### Create Database

```
//Create database default using env development
npx sequelize db:create

//Create database default using env production
npx sequelize db:create --env production
```

### Running Migration

```
npx sequelize-cli db:migrate
```

### Running Seeder

```
npx sequelize-cli db:seed:all
```
