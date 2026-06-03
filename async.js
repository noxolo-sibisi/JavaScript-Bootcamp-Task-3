
const studentDatabase = [
    { id: 1, firstName: 'Asanda', lastName: 'Mkhize', email: 'asanda.mkhize@example.com', course: 'Computer Science', age: 20 },
    { id: 2, firstName: 'Zanele', lastName: 'Smith', email: 'zanele.smith@example.com', course: 'Mathematics', age: 22 },
    { id: 3, firstName: 'Sipho', lastName: 'Bhengu', email: 'sipho.bhengu@example.com', course: 'Physics', age: 21 },
    { id: 4, firstName: 'Cody', lastName: 'Rhodes', email: 'cody.rhodes@example.com', course: 'Biology', age: 23 },
    { id: 5, firstName: 'David', lastName: 'Wilson', email: 'david.wilson@example.com', course: 'Engineering', age: 24 }
];


function showSyncMessages() {
    const outputDiv = document.getElementById('syncOutput');
    outputDiv.innerHTML = '';  

    
    const msg1 = document.createElement('p');
    msg1.textContent = 'Step-1 - The function is starting';
    outputDiv.appendChild(msg1);

  
    const msg2 = document.createElement('p');
    msg2.textContent = 'Step-2 - The Process is in action';
    outputDiv.appendChild(msg2);

    
    const msg3 = document.createElement('p');
    msg3.textContent = 'Step-3 - The function reached the final stage';
    outputDiv.appendChild(msg3);

    
    const proof = document.createElement('small');
    proof.textContent = 'All three messages appeared instantly, line by line.';
    outputDiv.appendChild(proof);
}


const syncBtn = document.getElementById('fetchBtn');
syncBtn.addEventListener('click', showSyncMessages);

function displayStudentRecords() {
    const outputDiv = document.getElementById('studentOutput');
    outputDiv.innerHTML = '<p>Loading student records... Please wait 3 seconds.</p>';

    setTimeout(function() {
        
        outputDiv.innerHTML = '';

        
        const title = document.createElement('h3');
        title.textContent = 'Student Records (after 3 seconds)';
        outputDiv.appendChild(title);

        for (let i = 0; i < studentDatabase.length; i++) {
            const student = studentDatabase[i];
            const recordDiv = document.createElement('div');
            recordDiv.style.border = '1px solid #ccc';
            recordDiv.style.margin = '10px 0';
            recordDiv.style.padding = '10px';
            recordDiv.innerHTML = `
                <strong>ID:</strong> ${student.id}<br>
                <strong>Name:</strong> ${student.firstName} ${student.lastName}<br>
                <strong>Email:</strong> ${student.email}<br>
                <strong>Course:</strong> ${student.course}<br>
                <strong>Age:</strong> ${student.age}
                <hr>
            `;
            outputDiv.appendChild(recordDiv);
        }
    }, 3000);  
}

const fetchBtn = document.getElementById('fetchBtn');
fetchBtn.addEventListener('click', displayStudentRecords);