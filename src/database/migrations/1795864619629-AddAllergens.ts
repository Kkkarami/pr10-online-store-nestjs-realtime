import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAllergens1795864619629 implements MigrationInterface {
    name = 'AddAllergens1795864619629'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "allergens" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(100) NOT NULL, CONSTRAINT "UQ_d73253c8773f3fa18a3eb2e6721" UNIQUE ("name"), CONSTRAINT "PK_c8da6052d5476bc22463c7f8321" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "dish_allergens" ("dishesId" uuid NOT NULL, "allergensId" uuid NOT NULL, CONSTRAINT "PK_bb94c865674b5d203f412531e33" PRIMARY KEY ("dishesId", "allergensId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_19bd47b18f4598741d93bdd304" ON "dish_allergens"  ("dishesId") `);
        await queryRunner.query(`CREATE INDEX "IDX_f627011557d056edf318e20fa7" ON "dish_allergens"  ("allergensId") `);
        await queryRunner.query(`ALTER TABLE "dish_allergens" ADD CONSTRAINT "FK_19bd47b18f4598741d93bdd3041" FOREIGN KEY ("dishesId") REFERENCES "dishes"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "dish_allergens" ADD CONSTRAINT "FK_f627011557d056edf318e20fa7a" FOREIGN KEY ("allergensId") REFERENCES "allergens"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dish_allergens" DROP CONSTRAINT "FK_f627011557d056edf318e20fa7a"`);
        await queryRunner.query(`ALTER TABLE "dish_allergens" DROP CONSTRAINT "FK_19bd47b18f4598741d93bdd3041"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f627011557d056edf318e20fa7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_19bd47b18f4598741d93bdd304"`);
        await queryRunner.query(`DROP TABLE "dish_allergens"`);
        await queryRunner.query(`DROP TABLE "allergens"`);
    }

}
