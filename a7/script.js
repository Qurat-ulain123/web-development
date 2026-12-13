const storageKey = 'a7-registrations';

function getSavedRegistrations() {
    const saved = localStorage.getItem(storageKey);

    if (!saved) {
        return [];
    }

    try {
        const registrations = JSON.parse(saved);
        return Array.isArray(registrations) ? registrations : [];
    } catch (error) {
        return [];
    }
}

const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');
const clearButton = document.querySelector('#clear-table');

if (form) {
    const formStatus = document.querySelector('#form-status');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const registration = {};

        for (const [key, value] of formData.entries()) {
            registration[key] = value;
        }

        registration.password = '';
        registration.submittedAt = new Date().toISOString();

        const savedRegistrations = getSavedRegistrations();
        savedRegistrations.push(registration);
        localStorage.setItem(storageKey, JSON.stringify(savedRegistrations));

        form.reset();
        if (formStatus) {
            formStatus.textContent = 'Details saved successfully.';
        }
        form.querySelector('input:not([type="hidden"])').focus();
    });
}

if (tableRows) {
    const savedRegistrations = getSavedRegistrations();

    savedRegistrations.forEach((registration) => {
        const row = document.createElement('tr');
        const columns = tableRows.closest('table')
            .querySelectorAll('thead th[data-field]');

        for (const column of columns) {
            const fieldName = column.dataset.field;
            const cell = document.createElement('td');

            cell.textContent = fieldName === 'password'
                ? ''
                : (registration[fieldName] || '');

            row.appendChild(cell);
        }

        tableRows.appendChild(row);
    });
}

if (clearButton) {
    clearButton.addEventListener('click', () => {
        localStorage.removeItem(storageKey);

        if (tableRows) {
            tableRows.innerHTML = '';
        }

        const tableStatus = document.querySelector('#table-status');
        if (tableStatus) {
            tableStatus.textContent = 'Saved registrations cleared.';
        }
    });
}
