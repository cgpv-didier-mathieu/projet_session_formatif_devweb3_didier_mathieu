/*
  Warnings:

  - Added the required column `position` to the `joueurs` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `joueurs` ADD COLUMN `position` ENUM('ATTAQUANT', 'DEFENSEUR', 'GARDIEN') NOT NULL;
