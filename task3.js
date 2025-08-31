document.addEventListener('DOMContentLoaded', () => {
    const dataContainer = document.getElementById('data-container');
    const apiUrl = 'https://jsonplaceholder.typicode.com/posts/1'; // Example API endpoint

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // Display the fetched data
            dataContainer.innerHTML = `
                <h2>${data.title}</h2>
                <p>${data.body}</p>
                <p>User ID: ${data.userId}</p>
            `;
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            dataContainer.innerHTML = `<p style="color: red;">Failed to load data: ${error.message}</p>`;
        });
});