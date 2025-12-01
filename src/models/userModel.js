const pool = require('../db/connection');
const bcrypt = require('bcrypt');

class UserModel {
  async createUser(email, password, username = null) {
    const passwordHash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS || 12));
    
    const query = `
      INSERT INTO users (email, password_hash, username)
      VALUES ($1, $2, $3)
      RETURNING id, email, username, created_at, is_email_verified
    `;
    
    try {
      const result = await pool.query(query, [email, passwordHash, username]);
      return result.rows[0];
    } catch (error) {
      if (error.code === '23505') {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

  async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }

  async setVerificationToken(userId, token) {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    
    const query = `
      UPDATE users 
      SET email_verification_token = $1, 
          email_verification_expires = $2
      WHERE id = $3
    `;
    
    await pool.query(query, [token, expiresAt, userId]);
  }

  async verifyEmail(token) {
    const query = `
      UPDATE users 
      SET is_email_verified = true,
          email_verification_token = NULL,
          email_verification_expires = NULL
      WHERE email_verification_token = $1
        AND email_verification_expires > NOW()
      RETURNING id, email, is_email_verified
    `;
    
    const result = await pool.query(query, [token]);
    return result.rows[0];
  }
}

module.exports = new UserModel();
