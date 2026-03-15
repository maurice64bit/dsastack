let stack = [];

function updateDisplay() {
    const list = document.getElementById('stackList');
    list.innerHTML = '';
    for (let i = stack.length - 1; i >= 0; i--) {
        const li = document.createElement('li');
        li.textContent = stack[i];
        list.appendChild(li);
    }
}

function showMessage(msg) {
    document.getElementById('message').textContent = msg;
}

document.getElementById('addBtn').addEventListener('click', () => {
    const name = document.getElementById('studentName').value.trim();
    if (name) {
        stack.push(name);
        updateDisplay();
        showMessage(`Added ${name} to the stack.`);
        document.getElementById('studentName').value = '';
    } else {
        showMessage('Please enter a student name.');
    }
});

document.getElementById('popBtn').addEventListener('click', () => {
    if (stack.length > 0) {
        const removed = stack.pop();
        updateDisplay();
        showMessage(`Removed ${removed} from the stack.`);
    } else {
        showMessage('Stack is empty.');
    }
});

document.getElementById('peekBtn').addEventListener('click', () => {
    if (stack.length > 0) {
        showMessage(`Last student: ${stack[stack.length - 1]}`);
    } else {
        showMessage('Stack is empty.');
    }
});

document.getElementById('isEmptyBtn').addEventListener('click', () => {
    if (stack.length === 0) {
        showMessage('Stack is empty.');
    } else {
        showMessage('Stack is not empty.');
    }
});

document.getElementById('sizeBtn').addEventListener('click', () => {
    showMessage(`Stack size: ${stack.length}`);
});