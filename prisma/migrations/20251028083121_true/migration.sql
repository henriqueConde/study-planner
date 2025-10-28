-- CreateTable
CREATE TABLE "settings" (
    "userId" TEXT NOT NULL,
    "timezone" TEXT NOT NULL DEFAULT 'Europe/Lisbon',
    "studyWindows" JSONB NOT NULL DEFAULT '[]',

    CONSTRAINT "settings_pkey" PRIMARY KEY ("userId")
);

-- AddForeignKey
ALTER TABLE "settings" ADD CONSTRAINT "settings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
