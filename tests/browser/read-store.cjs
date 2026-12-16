// Reuse a read-only observer per document and account. Each observation still
// starts a new transaction and must see committed data, including after reload.
module.exports = accountId => (page, name) => page.evaluate(async ({ accountId, name }) => {
    const key = Symbol.for('revive-test-reader-' + accountId);
    const open = () => new Promise((resolve, reject) => {
        const request = indexedDB.open('revive-account-' + accountId);
        // A probe must never create an empty database before the app has opened it.
        request.onupgradeneeded = () => {
            reject(new Error('Missing account database before observing ' + name));
            request.transaction.abort();
        };
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            const db = request.result;
            db.onversionchange = db.onclose = () => {
                db.close();
                if (window[key] === db) delete window[key];
            };
            window[key] = db;
            resolve(db);
        };
    });
    for (let attempt = 0; ; attempt++) {
        try {
            const db = window[key] || await open();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(name, 'readonly');
                const rows = tx.objectStore(name).getAll();
                tx.oncomplete = () => resolve(rows.result);
                tx.onabort = () => reject(tx.error);
            });
        } catch (error) {
            // WebKit can briefly lose the database process. Only retry the probe,
            // never the application's writes, other DOM errors or an assertion.
            if (error?.name !== 'UnknownError' || attempt === 2) throw error;
            window[key]?.close();
            delete window[key];
            await new Promise(resolve => setTimeout(resolve, 100 * (attempt + 1)));
        }
    }
}, { accountId, name });
