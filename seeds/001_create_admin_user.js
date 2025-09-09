const bcrypt = require('bcryptjs');

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();
  
  // Hash the admin password
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  // Insert seed entries
  await knex('users').insert([
    {
      email: 'admin@tvet.gov.rw',
      password: hashedPassword,
      firstName: 'System',
      lastName: 'Administrator',
      phone: '+250788000000',
      role: 'ADMIN',
      isActive: true
    },
    {
      email: 'user@example.com',
      password: await bcrypt.hash('user123', 12),
      firstName: 'Test',
      lastName: 'User',
      phone: '+250788111111',
      role: 'NORMAL',
      isActive: true
    }
  ]);
};
