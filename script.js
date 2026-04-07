
(async function cancelRequests() {
    const delay = (ms) => new Promise(res => setTimeout(res, ms));

    function getCancelButtons() {
        return Array.from(document.querySelectorAll('div[role="button"]'))
            .filter(btn => btn.innerText.toLowerCase().includes('cancel request'));
    }

    let totalCancelled = 0;

    while (true) {
        let buttons = getCancelButtons();

        if (buttons.length === 0) {
            console.log("Scrolling for more...");
            window.scrollTo(0, document.body.scrollHeight);
            await delay(3000);
            buttons = getCancelButtons();

            if (buttons.length === 0) break;
        }

        for (let btn of buttons) {
            btn.click();
            totalCancelled++;
            console.log(`Cancelled: ${totalCancelled}`);

            const randomDelay = Math.floor(Math.random() * 3000) + 1000;
            await delay(randomDelay);
        }
    }

    console.log("All friend requests cancelled.");
})();
