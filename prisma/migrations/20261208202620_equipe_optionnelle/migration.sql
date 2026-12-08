-- DropForeignKey
ALTER TABLE `joueurs` DROP FOREIGN KEY `joueurs_ibfk_1`;

-- AlterTable
ALTER TABLE `joueurs` MODIFY `id_equipe` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `joueurs` ADD CONSTRAINT `joueurs_id_equipe_fkey` FOREIGN KEY (`id_equipe`) REFERENCES `equipes`(`id`) ON DELETE SET NULL ON UPDATE NO ACTION;
