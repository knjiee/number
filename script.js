document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('input');
    const button = document.getElementById('generate');
    const copyButton = document.getElementById('copy');
    const output = document.getElementById('output');

    button.addEventListener('click', () => {
        const raw = input.value || '';
        const lines = raw
            .split('\n')
            .map(line => line.trim())
            .filter(line => line !== '');

        // Clear old result
        output.innerHTML = '';

        // Create numbered list items
        lines.forEach(text => {
            const li = document.createElement('li');
            li.textContent = text;
            output.appendChild(li);
        });

        // Show copy button if there are results
        if (lines.length > 0) {
            copyButton.style.display = 'inline-block';
        }
    });

    copyButton.addEventListener('click', () => {
        const listItems = output.querySelectorAll('li');
        const numberedList = Array.from(listItems)
            .map((li, index) => `${index + 1}. ${li.textContent}`)
            .join('\n');

        // Copy to clipboard
        navigator.clipboard.writeText(numberedList).then(() => {
            // Show feedback
            const originalText = copyButton.textContent;
            copyButton.textContent = 'Copied!';
            copyButton.style.backgroundColor = '#10b981';

            setTimeout(() => {
                copyButton.textContent = originalText;
                copyButton.style.backgroundColor = '#2563eb';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
            alert('Failed to copy. Please select and copy manually.');
        });
    });
});


