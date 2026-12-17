document.getElementById('btn').addEventListener('click', async () => {
 const answer = await window.api.ping();
 document.getElementById('result').textContent =
 answer.ok ? answer.data : 'Помилка: ' + answer.error;
});