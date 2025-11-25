-- CreateEnum
CREATE TYPE "ReleaseStatus" AS ENUM ('DRAFT', 'STEP_1_COMPLETED', 'STEP_2_COMPLETED', 'STEP_3_COMPLETED', 'STEP_4_COMPLETED', 'SUBMITTED', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "ReleaseType" AS ENUM ('SINGLE', 'ALBUM', 'EP', 'MIxtape', 'COMPILATION', 'LIVE', 'REMIX', 'SOUNDTRACK');

-- CreateTable
CREATE TABLE "releases" (
    "id" TEXT NOT NULL,
    "artistName" TEXT NOT NULL,
    "artistEmail" TEXT NOT NULL,
    "artistPhone" TEXT,
    "stageName" TEXT,
    "origin" TEXT,
    "releaseDate" TIMESTAMP(3) NOT NULL,
    "preOrderDate" TIMESTAMP(3),
    "labelName" TEXT,
    "albumArtistName" TEXT,
    "releaseTitle" TEXT NOT NULL,
    "typeOfRelease" "ReleaseType" NOT NULL,
    "artworkFileId" TEXT,
    "audioLink" TEXT,
    "genre" TEXT,
    "tiktokClipFileId" TEXT,
    "copyrightOwner" TEXT,
    "copyrightYear" INTEGER,
    "isrcCode" TEXT,
    "upcCode" TEXT,
    "legalRepresentative" TEXT,
    "isExplicit" BOOLEAN DEFAULT false,
    "language" TEXT,
    "territory" TEXT,
    "releaseVersion" TEXT,
    "userId" TEXT NOT NULL,
    "status" "ReleaseStatus" NOT NULL,
    "currentStep" INTEGER NOT NULL DEFAULT 1,
    "submittedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "releases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "songs" (
    "id" TEXT NOT NULL,
    "songTitle" TEXT NOT NULL,
    "iswcCode" TEXT,
    "songReleaseDate" TIMESTAMP(3),
    "recordingArtists" TEXT,
    "recordLabel" TEXT,
    "recordLabelAttorney" TEXT,
    "releaseId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "songs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contributors" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "contribution" TEXT,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "address" TEXT,
    "publisher" TEXT,
    "affiliation" TEXT,
    "ipiCaeNumber" TEXT,
    "percentage" DOUBLE PRECISION NOT NULL,
    "songId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contributors_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "songs" ADD CONSTRAINT "songs_releaseId_fkey" FOREIGN KEY ("releaseId") REFERENCES "releases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contributors" ADD CONSTRAINT "contributors_songId_fkey" FOREIGN KEY ("songId") REFERENCES "songs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
