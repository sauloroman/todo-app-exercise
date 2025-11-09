-- CreateEnum
CREATE TYPE "TodoStatus" AS ENUM ('pending', 'completed');

-- CreateTable
CREATE TABLE "Todo" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" VARCHAR(500) NOT NULL,
    "status" "TodoStatus" NOT NULL DEFAULT 'pending',

    CONSTRAINT "Todo_pkey" PRIMARY KEY ("id")
);
