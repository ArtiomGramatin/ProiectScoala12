// ========== TAB-URI ==========
document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.tab;

            // Elimină clasa activă de la toate butoanele și conținuturile
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            // Activează butonul și conținutul selectat
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // ========== COPIERE COD ==========
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const wrapper = button.closest('.code-wrapper');
            const codeBlock = wrapper.querySelector('pre code');

            if (!codeBlock) return;

            // Obține textul codului, păstrând formatarea originală
            const codeText = codeBlock.textContent;

            try {
                await navigator.clipboard.writeText(codeText);
                button.textContent = 'Copiat!';
                button.classList.add('copied');

                setTimeout(() => {
                    button.textContent = 'Copiază';
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                // Fallback pentru browsere mai vechi
                const textarea = document.createElement('textarea');
                textarea.value = codeText;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();

                try {
                    document.execCommand('copy');
                    button.textContent = 'Copiat!';
                    button.classList.add('copied');
                    setTimeout(() => {
                        button.textContent = 'Copiază';
                        button.classList.remove('copied');
                    }, 2000);
                } catch (fallbackErr) {
                    button.textContent = 'Eroare';
                    setTimeout(() => { button.textContent = 'Copiază'; }, 2000);
                }

                document.body.removeChild(textarea);
            }
        });
    });
});