// User-defined function to calculate
// the amount for one product
function calculateProductAmount(quantity, price) {

    return quantity * price;
}


// User-defined function to calculate
// total bill amount
function calculateTotal(amounts) {

    let total = 0;

    // Iteration statement
    for (let i = 0; i < amounts.length; i++) {

        total = total + amounts[i];
    }

    return total;
}


// User-defined function to calculate discount
function calculateDiscount(total) {

    let discount = 0;

    // 10% discount if total exceeds ₹2000
    if (total > 2000) {

        discount = total * 0.10;
    }

    return discount;
}


// Form submission
document.getElementById("billForm")
    .addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Product names
        const product1 =
            document.getElementById("product1").value;

        const product2 =
            document.getElementById("product2").value;

        const product3 =
            document.getElementById("product3").value;


        // Quantity values
        const quantity1 =
            Number(document.getElementById("quantity1").value);

        const quantity2 =
            Number(document.getElementById("quantity2").value);

        const quantity3 =
            Number(document.getElementById("quantity3").value);


        // Unit prices
        const price1 =
            Number(document.getElementById("price1").value);

        const price2 =
            Number(document.getElementById("price2").value);

        const price3 =
            Number(document.getElementById("price3").value);


        // Calculate individual amounts
        const amount1 =
            calculateProductAmount(quantity1, price1);

        const amount2 =
            calculateProductAmount(quantity2, price2);

        const amount3 =
            calculateProductAmount(quantity3, price3);


        // Store amounts in an array
        const amounts = [
            amount1,
            amount2,
            amount3
        ];


        // Calculate total
        const total =
            calculateTotal(amounts);


        // Calculate discount
        const discount =
            calculateDiscount(total);


        // Calculate final payable amount
        const finalAmount =
            total - discount;


        // Display product details
        document.getElementById("billDetails").innerHTML = `

            <div class="bill-item">
                <span>
                    ${product1}
                    (${quantity1} × ₹${price1.toFixed(2)})
                </span>
                <strong>
                    ₹${amount1.toFixed(2)}
                </strong>
            </div>

            <div class="bill-item">
                <span>
                    ${product2}
                    (${quantity2} × ₹${price2.toFixed(2)})
                </span>
                <strong>
                    ₹${amount2.toFixed(2)}
                </strong>
            </div>

            <div class="bill-item">
                <span>
                    ${product3}
                    (${quantity3} × ₹${price3.toFixed(2)})
                </span>
                <strong>
                    ₹${amount3.toFixed(2)}
                </strong>
            </div>
        `;


        // Display total
        document.getElementById("total")
            .textContent = total.toFixed(2);


        // Display discount
        document.getElementById("discount")
            .textContent = discount.toFixed(2);


        // Display final amount
        document.getElementById("finalAmount")
            .textContent = finalAmount.toFixed(2);

    });