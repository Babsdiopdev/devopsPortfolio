document.addEventListener("DOMContentLoaded", () => {


  async function loadData() {
    const res = await fetch("http://localhost:8090/api/status");
    const data = await res.json();

    document.getElementById("status").innerText = data.status;
    document.getElementById("cpu").innerText = data.cpu;
    document.getElementById("memory").innerText = data.memory;
    document.getElementById("cpuAlert").innerText = data.cpu;

    const list = document.getElementById("containers");
    list.innerHTML = "";
    data.containers.forEach(c => {
      const li = document.createElement("li");
      li.innerText = c;
      list.appendChild(li);
    });

    document.getElementById("terminal").innerText = data.logs;
  }

  setInterval(loadData, 2000);
  
  loadData();
 const cpuCtx = document.getElementById("cpuChart");
  const memCtx = document.getElementById("memChart");

  // sécurité si canvas non trouvé
  if (!cpuCtx || !memCtx) {
    console.error("Canvas non trouvé !");
    return;
  }

  const labels = [];
  const cpuData = [];
  const memData = [];

  const cpuChart = new Chart(cpuCtx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "CPU %",
        data: cpuData
      }]
    }
  });

  const memChart = new Chart(memCtx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Memory MB",
        data: memData
      }]
    }
  });

  async function updateCharts() {
    try {
      const res = await fetch("http://localhost:8090/api/status");
      const data = await res.json();

      console.log("DATA:", data); // debug

      const time = new Date().toLocaleTimeString();

      labels.push(time);
      cpuData.push(data.cpu);
      memData.push(data.memory);

      if (labels.length > 10) {
        labels.shift();
        cpuData.shift();
        memData.shift();
      }

      cpuChart.update();
      memChart.update();

    } catch (err) {
      console.error("Erreur fetch:", err);
    }
  }

  // lancement
  updateCharts();
  setInterval(updateCharts, 2000);

});
