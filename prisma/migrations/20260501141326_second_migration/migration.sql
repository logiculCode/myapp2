-- CreateEnum
CREATE TYPE "Platform" AS ENUM ('PS5', 'PS4', 'PS3', 'PC');

-- AlterTable
ALTER TABLE "Game" ADD COLUMN     "platform" "Platform" NOT NULL DEFAULT 'PC';
