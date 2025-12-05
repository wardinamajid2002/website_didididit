const searchInput = document.getElementById('search-input');
const resultsContainer = document.getElementById('results');
let itemsData = [];


//fetch items
fetch('items.json')
    .then(response => response.json())
    .then(data =>

        {
            itemsData = data;
            console.log(itemsData);
        }
    )
    .catch(error => console.error('error loading', error));


searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    resultsContainer.innerHTML = ''; // Clear previous results

    if (query.length < 2) return; // Only search if query is long enough

    const filteredItems = itemsData.filter(item => {
        // Check if the search query matches the "Item Name"
        return item["Item Name"].toLowerCase().includes(query);
})
});

filteredItems.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('result-item');
        
        div.innerHTML = `<strong>${item["Item Name"]}</strong>: ${item["gto"]}`;
        resultsContainer.appendChild(div);
    });
