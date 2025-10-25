const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
const FILE_DIR = path.join(__dirname, 'files');

app.get('/', (req, res) => {
  const filename = 'virus.exe';
  const filePath = path.join(FILE_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return res.send(`
      <h2>No file found</h2>
      <p>Put your file at <code>./files/${filename}</code> then reload.</p>
    `);
  }

  res.send(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Download</title>
        <style>
          body{font-family:system-ui,Arial,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}
          .card{padding:28px;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,0.08);text-align:center}
          .btn{display:inline-block;padding:14px 22px;border-radius:10px;background:#007bff;color:#fff;text-decoration:none;font-weight:700}
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Download File</h1>
          <p>Malicious files can be downloaded by javascript without user interaction</p>
          <a class="btn" href="/download/${encodeURIComponent(filename)}" download>Download</a>
        </div>
        <script>
          document.querySelector("a.btn").click();
        </script>
      </body>
    </html>
  `);
});

app.get('/download/:filename', (req, res) => {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(FILE_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send('File not found.');
  }

  res.download(filePath, filename, (err) => {
    if (err) {
      console.error('Download error:', err);
      if (!res.headersSent) res.status(500).send('Download failed.');
    }
  });
});

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});
