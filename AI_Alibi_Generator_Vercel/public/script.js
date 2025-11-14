
document.getElementById('generate').addEventListener('click', async () => {
  const payload = {
    scenario: document.getElementById('scenario').value,
    recipient: document.getElementById('recipient').value,
    tone: document.getElementById('tone').value,
    detail: document.getElementById('detail').value,
    extra: document.getElementById('extra').value
  }

  document.getElementById('output').textContent = "Generating..."

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    document.getElementById('output').textContent = data.output
  } catch (err) {
    document.getElementById('output').textContent = "Error generating excuse. Try again."
  }
})

document.getElementById('copy').addEventListener('click', () => {
  navigator.clipboard.writeText(document.getElementById('output').textContent)
})
