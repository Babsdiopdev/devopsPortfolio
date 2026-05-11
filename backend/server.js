const express = require("express");
const os = require("os");
const { exec } = require("child_process");

const app = express();

// CORS (important pour frontend)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

  let alertSent = false;
app.get("/api/status", (req, res) => {
  
   const cpu = Math.floor(Math.random() * 100); // ou ton vrai calcul

  if (cpu > 80 && !alertSent) {
    sendEmailAlert(cpu);
    alertSent = true;
  }

  if (cpu < 70) {
    alertSent = false;
  }

  exec("docker ps --format '{{.Names}}: {{.Status}}'",{
  env: {
    ...process.env,
    DOCKER_API_VERSION: "1.44"
  }
},   (err, stdout) => {

    const containers = stdout
      ? stdout.trim().split("\n")
      : [];

    res.json({
      status: "All systems operational",
      cpu: Math.floor(Math.random() * 100),
      memory: Math.floor((os.totalmem() - os.freemem()) / 1024 / 1024),

      containers: containers,

      logs: `
$ docker ps
${stdout}

$ uptime
${os.uptime()} seconds

$ memory
${Math.floor((os.totalmem() - os.freemem()) / 1024 / 1024)} MB used
`
    });

  });

});

app.listen(3000, () => console.log("🚀 API running"));

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "nogayediop973@gmail.com",
    pass: "wdgh rptq lshs hnyc"
  }
});

async function sendEmailAlert(cpu) {
  try {
    await transporter.sendMail({
      from: "DevOps Monitor <nogayediop973@gmail.com>",
      to: "jiguen2023@gmail.com",
      subject: "🚨 Alerte CPU",
      text: `Attention ! Le CPU a dépassé le seuil : ${cpu}%`
    });

    console.log("✅ Email envoyé");
  } catch (err) {
    console.error("❌ Erreur email:", err);
  }
}