/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('applications', function(table) {
    table.increments('id').primary();
    table.text('message');
    table.enum('status', ['PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED']).defaultTo('PENDING');
    table.timestamp('appliedAt').defaultTo(knex.fn.now());
    table.timestamp('updatedAt').defaultTo(knex.fn.now());
    
    // Registration Type
    table.enum('registrationType', ['KWIGA_IMYUGA', 'GUSHAKIRWA_AKAZI']).notNullable();
    
    // Personal Information
    table.string('firstName', 100).notNullable();
    table.string('lastName', 100).notNullable();
    table.string('nationalId', 16).notNullable().unique();
    table.enum('gender', ['GABO', 'GORE']).notNullable();
    table.date('dateOfBirth').notNullable();
    table.string('telephone', 20).notNullable();
    table.string('email', 255);
    
    // Location
    table.string('province', 100).notNullable();
    table.string('district', 100).notNullable();
    table.string('sector', 100).notNullable();
    table.string('cell', 100).notNullable();
    table.string('village', 100).notNullable();
    
    // Education
    table.string('educationLevel', 100).notNullable();
    
    // Skills/Professions
    table.string('primarySkill', 100).notNullable();
    table.string('secondarySkill', 100);
    table.string('tertiarySkill', 100);
    table.text('otherSkills');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('applications');
};
