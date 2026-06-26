alert("JavaScript Loaded!");

async function sendMessage() {
    alert("Send button clicked!");

    const msg = document.getElementById("msg").value;

    const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: msg
        })
    });

    const data = await response.json();

    document.getElementById("chat").innerHTML +=
        `<p><b>You:</b> ${msg}</p>
         <p><b>AI:</b> ${data.reply}</p>`;
}