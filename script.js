// Job Scheduling System (First Come First Serve - FCFS)

let jobs = [];

document.getElementById("jobForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("jobName").value.trim();
  const arrival = parseInt(document.getElementById("arrivalTime").value);
  const burst = parseInt(document.getElementById("burstTime").value);

  if (name === "" || isNaN(arrival) || isNaN(burst)) {
    alert("Please fill all fields correctly!");
    return;
  }

  jobs.push({ name, arrival, burst });
  document.getElementById("jobForm").reset();
  displayJobs();
});

function displayJobs() {
  jobs.sort((a, b) => a.arrival - b.arrival);

  let currentTime = 0;
  const tbody = document.querySelector("#jobTable tbody");
  tbody.innerHTML = "";

  jobs.forEach((job) => {
    if (currentTime < job.arrival) currentTime = job.arrival;
    const completion = currentTime + job.burst;
    const turnaround = completion - job.arrival;
    const waiting = turnaround - job.burst;
    currentTime = completion;

    const row = `<tr>
      <td>${job.name}</td>
      <td>${job.arrival}</td>
      <td>${job.burst}</td>
      <td>${completion}</td>
      <td>${turnaround}</td>
      <td>${waiting}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}
