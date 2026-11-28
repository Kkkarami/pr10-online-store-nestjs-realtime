import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRelations1795863708054 implements MigrationInterface {
    name = 'CreateRelations1795863708054'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "menu_categories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(100) NOT NULL, CONSTRAINT "UQ_30e8482d17959bb79ead70da22d" UNIQUE ("name"), CONSTRAINT "PK_124ae987900336f983881cb04e6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "dishes" ADD "categoryId" uuid`);
        await queryRunner.query(`ALTER TABLE "dishes" ADD CONSTRAINT "FK_9491dfcdc274899d7c73722987b" FOREIGN KEY ("categoryId") REFERENCES "menu_categories"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dishes" DROP CONSTRAINT "FK_9491dfcdc274899d7c73722987b"`);
        await queryRunner.query(`ALTER TABLE "dishes" DROP COLUMN "categoryId"`);
        await queryRunner.query(`DROP TABLE "menu_categories"`);
    }

}
