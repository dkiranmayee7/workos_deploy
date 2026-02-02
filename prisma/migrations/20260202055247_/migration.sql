/*
  Warnings:

  - Added the required column `companyName` to the `jobs` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "WorkMode" AS ENUM ('ONSITE', 'REMOTE', 'HYBRID');

-- CreateEnum
CREATE TYPE "ExperienceLevel" AS ENUM ('FRESHER', 'ENTRY', 'MID', 'SENIOR', 'LEAD');

-- AlterTable
ALTER TABLE "jobs" ADD COLUMN     "benefits" TEXT[],
ADD COLUMN     "companyLogo" TEXT,
ADD COLUMN     "companyName" TEXT NOT NULL,
ADD COLUMN     "experienceLevel" "ExperienceLevel" NOT NULL DEFAULT 'ENTRY',
ADD COLUMN     "maxExperience" INTEGER,
ADD COLUMN     "minExperience" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "salaryMax" INTEGER,
ADD COLUMN     "salaryMin" INTEGER,
ADD COLUMN     "urgentHiring" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "workMode" "WorkMode" NOT NULL DEFAULT 'ONSITE';

-- CreateIndex
CREATE INDEX "jobs_location_idx" ON "jobs"("location");

-- CreateIndex
CREATE INDEX "jobs_type_idx" ON "jobs"("type");

-- CreateIndex
CREATE INDEX "jobs_workMode_idx" ON "jobs"("workMode");
