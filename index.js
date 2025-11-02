
        // Theme Toggle
        const themeToggle = document.getElementById('theme-toggle');
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = themeToggle.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });

        // Pie Chart
       const pieCtx = document.getElementById('pieChart').getContext('2d');

const pieChart = new Chart(pieCtx, {
  type: 'pie',
  data: {
    labels: ['Food & Dining', 'Transportation', 'Entertainment', 'Shopping', 'Bills'],
    datasets: [{
      data: [30, 15, 20, 25, 10],
      backgroundColor: [
        'rgba(76, 201, 240, 0.8)',
        'rgba(67, 97, 238, 0.8)',
        'rgba(248, 150, 30, 0.8)',
        'rgba(247, 37, 133, 0.8)',
        'rgba(114, 9, 183, 0.8)'
      ],
      borderColor: '#fff', // white borders for slice separation
      borderWidth: 2,
      hoverOffset: 20, // slice expands on hover
      borderRadius: 10 // rounded edges
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          boxWidth: 20,
          padding: 15,
          font: {
            size: 14,
            weight: 'bold'
          }
        }
      },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: { size: 16, weight: 'bold' },
        bodyFont: { size: 14 }
      }
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1200,
      easing: 'easeOutQuart'
    }
  }
});

        // Line Chart
       const lineCtx = document.getElementById('lineChart').getContext('2d');

// Create gradient fill for the line
const gradient = lineCtx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, 'rgba(67, 97, 238, 0.4)');
gradient.addColorStop(1, 'rgba(67, 97, 238, 0)');

// Create the line chart
const lineChart = new Chart(lineCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [{
            label: 'Expenses',
            data: [3200, 2950, 3500, 4100, 3800, 4200, 3900, 3700],
            borderColor: '#4361ee',
            backgroundColor: gradient,
            fill: true,
            tension: 0.4, // smooth curve
            pointBackgroundColor: '#fff',
            pointBorderColor: '#4361ee',
            pointRadius: 6,
            pointHoverRadius: 8,
            pointHoverBorderWidth: 2,
            pointHoverBackgroundColor: '#4361ee',
            pointHoverBorderColor: '#fff'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: { font: { size: 14, weight: 'bold' } }
            },
            tooltip: {
                backgroundColor: 'rgba(0,0,0,0.8)',
                titleFont: { size: 16, weight: 'bold' },
                bodyFont: { size: 14 }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: { color: 'rgba(0,0,0,0.05)' }
            },
            x: {
                grid: { color: 'rgba(0,0,0,0.05)' }
            }
        },
        animation: {
            duration: 1500,
            easing: 'easeOutQuart'
        }
    }
});

        // Table Sorting (basic implementation)
        document.querySelectorAll('.transaction-table th').forEach(header => {
            header.addEventListener('click', () => {
                const table = header.parentElement.parentElement.parentElement;
                const columnIndex = Array.from(header.parentElement.children).indexOf(header);
                const rows = Array.from(table.querySelectorAll('tbody tr'));
                
                rows.sort((a, b) => {
                    const aText = a.children[columnIndex].textContent;
                    const bText = b.children[columnIndex].textContent;
                    return aText.localeCompare(bText);
                });
                
                const tbody = table.querySelector('tbody');
                tbody.innerHTML = '';
                rows.forEach(row => tbody.appendChild(row));
            });
        });

        // Simulate real-time stock updates
        function updateStockPrices() {
            document.querySelectorAll('.stock-item').forEach(item => {
                const changeElement = item.querySelector('.stock-change');
                const priceElement = item.querySelector('.stock-price');
                
                // Random change between -2% and +2%
                const change = (Math.random() * 4 - 2).toFixed(2);
                const isPositive = change >= 0;
                
                // Update change indicator
                changeElement.textContent = `${isPositive ? '+' : ''}${change}%`;
                changeElement.className = `stock-change ${isPositive ? 'positive' : 'negative'}`;
                
                // Update price slightly based on change
                const currentPrice = parseFloat(priceElement.textContent.replace('$', '').replace(',', ''));
                const newPrice = (currentPrice * (1 + change/100)).toFixed(2);
                priceElement.textContent = `$${newPrice}`;
            });
        }

        // Update stock prices every 10 seconds
        setInterval(updateStockPrices, 10000);
    