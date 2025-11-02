
        // DOM Elements
        const addTransactionBtn = document.getElementById('add-transaction-btn');
        const addTransactionForm = document.getElementById('add-transaction-form');
        const cancelBtn = document.getElementById('cancel-btn');
        const transactionForm = document.getElementById('transaction-form');
        
        // Show/hide add transaction form
        addTransactionBtn.addEventListener('click', () => {
            addTransactionForm.style.display = 'block';
            addTransactionBtn.style.display = 'none';
        });
        
        cancelBtn.addEventListener('click', () => {
            addTransactionForm.style.display = 'none';
            addTransactionBtn.style.display = 'block';
            transactionForm.reset();
        });
        
        // Form submission
        transactionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const type = document.getElementById('type').value;
            const category = document.getElementById('category').value;
            const amount = document.getElementById('amount').value;
            const date = document.getElementById('date').value;
            const notes = document.getElementById('notes').value;
            
            // In a real app, you would save to Firebase here
            console.log('Saving transaction:', { type, category, amount, date, notes });
            
            // Show success message
            alert('Transaction added successfully!');
            
            // Reset form and hide
            transactionForm.reset();
            addTransactionForm.style.display = 'none';
            addTransactionBtn.style.display = 'block';
            
            // In a real app, you would update the table and summary cards here
        });
        
        // Filter functionality
        const typeFilter = document.getElementById('type-filter');
        const categoryFilter = document.getElementById('category-filter');
        const startDate = document.getElementById('start-date');
        const endDate = document.getElementById('end-date');
        
        [typeFilter, categoryFilter, startDate, endDate].forEach(element => {
            element.addEventListener('change', filterTransactions);
        });
        
        function filterTransactions() {
            // In a real app, you would filter the transactions based on the selected filters
            console.log('Filtering by:', {
                type: typeFilter.value,
                category: categoryFilter.value,
                startDate: startDate.value,
                endDate: endDate.value
            });
        }
        
        // Table sorting
        const tableHeaders = document.querySelectorAll('.transaction-table th');
        
        tableHeaders.forEach(header => {
            header.addEventListener('click', () => {
                // In a real app, you would sort the table by this column
                console.log('Sorting by:', header.textContent);
            });
        });
        
        // Set today's date as default for the date field
        document.getElementById('date').valueAsDate = new Date();
    