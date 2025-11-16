// Simple test script to demonstrate API functionality
// This simulates the API behavior without needing Vercel deployment

const testData = {
  files: []
};

// Simulate upload
function simulateUpload(fileName, url, password, adminPassword) {
  console.log('\n📤 SIMULATING UPLOAD...');
  console.log('─'.repeat(50));
  
  // Validate admin password
  if (adminPassword !== 'admin123') {
    console.log('❌ Error: Invalid admin password');
    return false;
  }
  
  // Validate password format
  if (!/^\d{12}$/.test(password)) {
    console.log('❌ Error: Password must be exactly 12 digits');
    return false;
  }
  
  // Check if password already exists
  if (testData.files.find(f => f.password === password)) {
    console.log('❌ Error: Password already in use');
    return false;
  }
  
  // Calculate expiration (7 days)
  const now = new Date();
  const expirationDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  // Add file
  const newFile = {
    password,
    url,
    fileName,
    createdAt: now.toISOString(),
    expires: expirationDate.toISOString()
  };
  
  testData.files.push(newFile);
  
  console.log('✅ Upload successful!');
  console.log(`   File Name: ${fileName}`);
  console.log(`   Password: ${password}`);
  console.log(`   URL: ${url}`);
  console.log(`   Expires: ${expirationDate.toLocaleString()}`);
  
  return true;
}

// Simulate download
function simulateDownload(password) {
  console.log('\n📥 SIMULATING DOWNLOAD...');
  console.log('─'.repeat(50));
  
  // Validate password format
  if (!/^\d{12}$/.test(password)) {
    console.log('❌ Error: Invalid password format');
    return false;
  }
  
  // Find file
  const match = testData.files.find(f => f.password === password);
  
  if (!match) {
    console.log('❌ Error: Invalid password. No file found.');
    return false;
  }
  
  // Check expiration
  const now = new Date();
  const expiry = new Date(match.expires);
  
  if (expiry < now) {
    console.log('❌ Error: This download link has expired.');
    return false;
  }
  
  console.log('✅ Access granted!');
  console.log(`   File Name: ${match.fileName}`);
  console.log(`   Redirecting to: ${match.url}`);
  console.log(`   Expires: ${expiry.toLocaleString()}`);
  
  return true;
}

// Run tests
console.log('\n🧪 PASSWORD-PROTECTED FILE DOWNLOAD - API TEST');
console.log('═'.repeat(50));

// Test 1: Upload a file
simulateUpload(
  'Important Document.pdf',
  'https://mega.nz/file/abc123',
  '123456789012',
  'admin123'
);

// Test 2: Upload another file
simulateUpload(
  'Project Files.zip',
  'https://mediafire.com/file/xyz789',
  '987654321098',
  'admin123'
);

// Test 3: Try to upload with duplicate password
simulateUpload(
  'Another File.docx',
  'https://drive.google.com/file/def456',
  '123456789012',
  'admin123'
);

// Test 4: Try to upload with wrong admin password
simulateUpload(
  'Secret File.pdf',
  'https://dropbox.com/file/ghi789',
  '111111111111',
  'wrongpassword'
);

// Test 5: Try to upload with invalid password format
simulateUpload(
  'Test File.txt',
  'https://onedrive.com/file/jkl012',
  'abc123',
  'admin123'
);

// Test 6: Download with correct password
simulateDownload('123456789012');

// Test 7: Download with wrong password
simulateDownload('000000000000');

// Test 8: Download with invalid format
simulateDownload('abc');

// Display summary
console.log('\n📊 SUMMARY');
console.log('═'.repeat(50));
console.log(`Total files uploaded: ${testData.files.length}`);
console.log('\nUploaded files:');
testData.files.forEach((file, index) => {
  console.log(`\n${index + 1}. ${file.fileName}`);
  console.log(`   Password: ${file.password}`);
  console.log(`   URL: ${file.url}`);
  console.log(`   Expires: ${new Date(file.expires).toLocaleString()}`);
});

console.log('\n✅ All tests completed!');
console.log('\n📝 Next steps:');
console.log('   1. Set up JSONBin.io account');
console.log('   2. Configure environment variables');
console.log('   3. Deploy to Vercel');
console.log('   4. Test with real cloud service links\n');
