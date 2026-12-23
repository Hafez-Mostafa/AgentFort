import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

// **Purpose:** Configure Prisma 8 to connect to a PostgreSQL database using environment variables 
// and define the location of the Prisma Contract file.

// **Short Description:** This file (`prisma.config.ts`) loads environment variables, initializes 
// the Prisma PostgreSQL ORM configuration, specifies the Contract file path, 
// and provides the database connection URL through `DATABASE_URL`.
export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
