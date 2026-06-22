document.addEventListener("DOMContentLoaded", () => {
    console.log("Responsive layout parsed. Bootstrap 5 engine operational.");

    // Alert button handler
    const alertBtn = document.getElementById("alertBtn");
    alertBtn.addEventListener("click", () => {
        alert("Alert Logs Empty: System running within nominal bounds.");
    });

    // Optional: Node button handlers
    document.getElementById("nodeAlphaBtn").addEventListener("click", () => {
        alert("Node Alpha: ACTIVE — 12ms latency. No anomalies detected.");
    });

    document.getElementById("nodeBetaBtn").addEventListener("click", () => {
        alert("Node Beta: STABLE — 45ms latency. Memory at 62%.");
    });
});