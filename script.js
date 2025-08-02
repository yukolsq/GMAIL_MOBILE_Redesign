document.addEventListener('DOMContentLoaded', () => {
    const formatButtons = document.querySelectorAll('.format-btn');
    const sendButton = document.getElementById('send-btn');
    const toast = document.getElementById('toast');
    const composeView = document.getElementById('compose-view');
    const inboxView = document.getElementById('inbox-view');
    const undoSendButton = document.getElementById('undo-send-btn');

    // Add event listeners to all formatting buttons
    formatButtons.forEach(button => {
        button.addEventListener('click', () => {
            const command = button.dataset.command;
            const value = button.dataset.value || null;
            
            // execCommand is deprecated but suitable for this simple demo
            document.execCommand(command, false, value);
        });
    });

    // Handle the send button click
    sendButton.addEventListener('click', () => {
        // 1. Show "Sent" toast notification
        toast.classList.add('show');

        // 2. Set a timer to hide the toast and switch views
        const sendTimeout = setTimeout(() => {
            toast.classList.remove('show');
            // 3. Switch to the inbox view
            composeView.classList.remove('active');
            inboxView.classList.add('active');
        }, 4000); // Wait 4 seconds before it disappears

        // 4. Handle the "Undo" button on the toast
        undoSendButton.onclick = () => {
            clearTimeout(sendTimeout); // Cancel the email sending
            toast.classList.remove('show');
            console.log("Send undone!");
            // Stay on the compose screen
        };
    });

    // Simple alert for header attach button
    document.getElementById('attach-btn-header').addEventListener('click', () => {
        alert('Attach file dialog would open here.');
    });
});
