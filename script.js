// Function to show SweetAlert success popup for "Order Now"
function showSuccessAlert() {
    Swal.fire({
        title: 'Order Successful!',
        text: 'Thank you for your order. Your pastry will be ready soon!',
        icon: 'success',
        confirmButtonText: 'OK',
        confirmButtonColor: '#f7a1b1'
    });
}

// Optional: Add any additional JS if needed (e.g., for more animations)