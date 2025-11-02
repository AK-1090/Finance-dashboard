
        // DOM Elements
        const addBudgetBtn = document.getElementById('add-budget-btn');
        const addBudgetForm = document.getElementById('add-budget-form');
        const cancelBtn = document.getElementById('cancel-btn');
        const budgetForm = document.getElementById('budget-form');
        
        // Show/hide add budget form
        addBudgetBtn.addEventListener('click', () => {
            addBudgetForm.style.display = 'block';
            addBudgetBtn.style.display = 'none';
        });
        
        cancelBtn.addEventListener('click', () => {
            addBudgetForm.style.display = 'none';
            addBudgetBtn.style.display = 'block';
            budgetForm.reset();
        });
        
        // Form submission
        budgetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const category = document.getElementById('category').value;
            const amount = document.getElementById('amount').value;
            const period = document.getElementById('period').value;
            const startDate = document.getElementById('start-date').value;
            
            // In a real app, you would save to Firebase here
            console.log('Saving budget:', { category, amount, period, startDate });
            
            // Show success message
            alert('Budget added successfully!');
            
            // Reset form and hide
            budgetForm.reset();
            addBudgetForm.style.display = 'none';
            addBudgetBtn.style.display = 'block';
            
            // In a real app, you would update the budget cards and charts here
        });
        
        // Set today's date as default for the date field
        document.getElementById('start-date').valueAsDate = new Date();
        
        // Pie Chart
        const pieCtx = document.getElementById('pieChart').getContext('2d');
        const pieChart = new Chart(pieCtx, {
            type: 'pie',
            data: {
                labels: ['Food & Dining', 'Housing & Rent', 'Transportation', 'Shopping', 'Utilities', 'Entertainment'],
                datasets: [{
                    data: [450, 1200, 180, 320, 150, 75],
                    backgroundColor: [
                        '#ff9f1c',
                        '#e71d36',
                        '#2ec4b6',
                        '#f72585',
                        '#4361ee',
                        '#7209b7'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
        
        // Bar Chart
        const barCtx = document.getElementById('barChart').getContext('2d');
        const barChart = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['Food', 'Housing', 'Transport', 'Shopping', 'Utilities', 'Entertainment'],
                datasets: [
                    {
                        label: 'Budget',
                        data: [600, 1200, 300, 400, 200, 100],
                        backgroundColor: '#4361ee'
                    },
                    {
                        label: 'Spent',
                        data: [450, 1200, 180, 320, 150, 75],
                        backgroundColor: '#f72585'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    