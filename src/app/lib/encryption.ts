import CryptoJS from 'crypto-js';

class EncryptionService {
  // Generate a unique encryption key for each user
  private getUserKey(userId: string): string {
    // In production, this would be derived from user's password or stored securely
    // For demo purposes, we'll use a combination of userId and a secret
    const SECRET_SALT = 'mindfulspace_e2e_encryption_v1';
    return CryptoJS.SHA256(userId + SECRET_SALT).toString();
  }

  // Encrypt message
  encrypt(message: string, userId: string): string {
    const key = this.getUserKey(userId);
    const encrypted = CryptoJS.AES.encrypt(message, key).toString();
    return encrypted;
  }

  // Decrypt message
  decrypt(encryptedMessage: string, userId: string): string {
    try {
      const key = this.getUserKey(userId);
      const decrypted = CryptoJS.AES.decrypt(encryptedMessage, key);
      return decrypted.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error('Decryption failed:', error);
      return '[Encrypted message - unable to decrypt]';
    }
  }

  // Encrypt journal entry
  encryptJournalEntry(entry: { title: string; content: string }, userId: string): { title: string; content: string } {
    return {
      title: this.encrypt(entry.title, userId),
      content: this.encrypt(entry.content, userId),
    };
  }

  // Decrypt journal entry
  decryptJournalEntry(entry: { title: string; content: string }, userId: string): { title: string; content: string } {
    return {
      title: this.decrypt(entry.title, userId),
      content: this.decrypt(entry.content, userId),
    };
  }
}

export const encryptionService = new EncryptionService();
