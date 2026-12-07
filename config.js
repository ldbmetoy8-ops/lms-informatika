// =======================================================
// KONFIGURASI BACKEND GOOGLE SHEETS & GOOGLE DRIVE
// =======================================================
const GAS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbxQhFkBFk0L7jrwoJ8c9FbcCKaBVoxWncVYVVe6TvHE02GYC6zNLmBCk-L37XCbA1YNlg/exec';

// Menggunakan fetch POST tanpa cookie akun Google (bebas bug multi-login siswa)
function callGAS(action, payload = {}) {
  return fetch(GAS_WEBAPP_URL, {
    method: 'POST',
    credentials: 'omit',
    redirect: 'follow',
    body: JSON.stringify({ action, payload })
  })
    .then(res => {
      if (!res.ok) throw new Error('Server Google tidak merespons (' + res.status + ').');
      return res.json();
    })
    .then(result => {
      if (result.error) throw new Error(result.error);
      return result.data;
    });
}

// Helper membaca file lokal menjadi Base64 untuk diunggah ke Google Drive
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = err => reject(err);
    reader.readAsDataURL(file);
  });
}
