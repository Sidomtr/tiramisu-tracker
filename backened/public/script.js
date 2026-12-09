// Get all products from the backend
fetch('/api/products')
    .then(response => response.json())
    .then(products => {
        const productList = document.getElementById('product-list');

products.forEach(product => {
    const item = document.createElement('p');
    item.textContent = `${product.productName} - €${product.productPrice}`;
    productList.appendChild(item);
});
    })
    .catch(error => {
        console.error('Error fetching products:', error);
    });

    // Get all production batches from the backend
Promise.all([
    fetch('/api/batches').then(response => response.json()),
    fetch('/api/sales').then(response => response.json())
])
.then(([batches, sales]) => {
    const batchList = document.getElementById('batch-list');

    let totalStock = 0;

    batches.forEach(batch => {
        const sold = sales
            .filter(sale => sale.productName === batch.productName)
            .reduce((total, sale) => total + sale.portionsSold, 0);

        const remainingStock = batch.portions - sold;
        totalStock += remainingStock;

        const item = document.createElement('p');
        item.textContent = `${batch.productName} - ${remainingStock} portions remaining`;
        batchList.appendChild(item);
    });

    const stock = document.createElement('p');
    stock.textContent = `Current Stock: ${totalStock} portions`;
    batchList.appendChild(stock);
})
.catch(error => {
    console.error('Error fetching stock:', error);
});

    // Get all sales records from the backend
fetch('/api/sales')
    .then(response => response.json())
    .then(sales => {
        const totalRevenue = sales.reduce((total, sale) => {
            return total + sale.totalRevenue;
        }, 0);

        const summaryList = document.getElementById('summary-list');

        const revenue = document.createElement('p');
        revenue.textContent = `Total Revenue: €${totalRevenue.toFixed(2)}`;
        summaryList.appendChild(revenue);

        const totalSold = sales.reduce((total, sale) => {
            return total + sale.portionsSold;
        }, 0);

        const portions = document.createElement('p');
        portions.textContent = `Total Portions Sold: ${totalSold}`;
        summaryList.appendChild(portions);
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


const saleForm = document.getElementById('sale-form');

saleForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const saleDate = document.getElementById('saleDate').value;
    const productName = document.getElementById('productName').value;
    const portionsSold = Number(document.getElementById('portionsSold').value);
    const wasted = Number(document.getElementById('wasted').value);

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
