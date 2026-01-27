// generateHash.js
import bcrypt from 'bcrypt';

const password = 'superadmin1758';
const saltRounds = 10;

bcrypt.hash(password, saltRounds).then(hash => {
  console.log('✅ Hash yang valid:');
  console.log(hash);
  console.log('\n📋 Salin hash di atas, lalu paste ke phpMyAdmin di kolom password.');
});