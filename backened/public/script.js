
// Get all products from the backend
fetch('/api/products')
    .then(response => {
        if (!response.ok) throw new Error('Could not load products.');
        return response.json();
    })
    .then(products => {
        const productList = document.getElementById('product-list');

        products.forEach(product => {
            const item = document.createElement('p');
            item.textContent =
                `${product.productName} - €${product.productPrice}`;
            productList.appendChild(item);
        });
    })
    .catch(error => {
        console.error('Error fetching products:', error);
    });


// Get production batches and calculate current stock
Promise.all([
    fetch('/api/batches').then(response => response.json()),
    fetch('/api/sales').then(response => response.json())
])
.then(([batches, sales]) => {
    const batchList = document.getElementById('batch-list');
    let totalStock = 0;

    // Find the latest batch for each product
    const latestBatches = [];

    batches.forEach(currentBatch => {
        const existingIndex = latestBatches.findIndex(
            item => item.productName === currentBatch.productName
        );

        if (existingIndex === -1) {
            latestBatches.push(currentBatch);
        } else {
            const existingBatch = latestBatches[existingIndex];

            if (
                new Date(currentBatch.productionDate) >
                    new Date(existingBatch.productionDate) ||
                (
                    new Date(currentBatch.productionDate).getTime() ===
                    new Date(existingBatch.productionDate).getTime() &&
                    currentBatch._id > existingBatch._id
                )
            ) {
                latestBatches[existingIndex] = currentBatch;
            }
        }
    });

    latestBatches.forEach(currentBatch => {
        const productBatches = batches.filter(
            item => item.productName === currentBatch.productName
        );

        const isOriginalBatch = productBatches.every(
            item => item._id === currentBatch._id
        );

        const usedStock = sales
            .filter(sale => {
                if (sale.batchId) {
                    return sale.batchId === currentBatch._id;
                }

                // Include older sales only for the original batch
                return isOriginalBatch;
            })
            .reduce((total, sale) => {
                return total + sale.portionsSold + sale.wasted;
            }, 0);

        const remainingStock = Math.max(
            0,
            currentBatch.portions - usedStock
        );

        totalStock += remainingStock;

        const item = document.createElement('p');
        item.textContent =
            `${currentBatch.productName} - ${remainingStock} portions remaining`;

        batchList.appendChild(item);
    });

    const stock = document.createElement('p');
    stock.textContent = `Current Stock: ${totalStock} portions`;
    batchList.appendChild(stock);
})
.catch(error => {
    console.error('Error fetching stock:', error);
});


// Get all sales records and display weekly summary
fetch('/api/sales')
    .then(response => {
        if (!response.ok) throw new Error('Could not load sales.');
        return response.json();
    })
    .then(sales => {
        const summaryList = document.getElementById('summary-list');

        // Calculate total revenue
        const totalRevenue = sales.reduce((total, sale) => {
            return total + sale.totalRevenue;
        }, 0);

        const revenue = document.createElement('p');
        revenue.textContent =
            `Total Revenue: €${totalRevenue.toFixed(2)}`;
        summaryList.appendChild(revenue);

        // Calculate total portions sold
        const totalSold = sales.reduce((total, sale) => {
            return total + sale.portionsSold;
        }, 0);

        const portions = document.createElement('p');
        portions.textContent = `Total Portions Sold: ${totalSold}`;
        summaryList.appendChild(portions);

        // Create sales chart
        const ctx = document.getElementById('salesChart');

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: sales.map(sale => sale.productName),
                datasets: [{
                    label: 'Portions Sold',
                    data: sales.map(sale => sale.portionsSold)
                }]
            },
            options: {
                responsive: true
            }
        });
    })
    .catch(error => {
        console.error('Error fetching sales:', error);
    });


// Record a Sale form
const saleForm = document.getElementById('sale-form');

saleForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const saleDate = document.getElementById('saleDate').value;
    const productName = document.getElementById('productName').value;
    const portionsSold =
        Number(document.getElementById('portionsSold').value);
    const wasted = Number(
        document.getElementById('wasted').value
    );

    const date = new Date(`${saleDate}T00:00:00`);

    const saleData = {
        saleDate,
        productName,
        portionsSold,
        wasted,
        dayName: date.toLocaleDateString('en-GB', {
            weekday: 'long'
        })
    };

    try {
        const response = await fetch('/api/sales', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(saleData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        document.getElementById('sale-message').textContent =
            'Sale recorded successfully!';

        saleForm.reset();
        window.location.reload();

    } catch (error) {
        document.getElementById('sale-message').textContent =
            error.message;
    }
});


// Reset Classic Tiramisu stock
document.getElementById('reset-classic').addEventListener('click', () => {
    resetStock('Classic Tiramisu', 100);
});


// Reset Alcohol-Free Tiramisu stock
document.getElementById('reset-alcohol-free').addEventListener('click', () => {
    resetStock('Alcohol-Free Tiramisu', 50);
});


// Function to create a new production batch
async function resetStock(productName, portions) {
    const confirmed = confirm(
        `Are you sure you want to reset ${productName} stock to ${portions} portions?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch('/api/batches/reset-stock', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                productName,
                portions
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        document.getElementById('reset-message').textContent =
            `${productName} stock has been reset successfully!`;

        window.location.reload();

    } catch (error) {
        document.getElementById('reset-message').textContent =
            error.message;
    }
}
