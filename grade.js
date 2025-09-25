     const tableBody = document.querySelector('#studentTable tbody');
    const averageDisplay = document.getElementById('average');

    let students = [];

    function addStudent() {
      const nameInput = document.getElementById('studentName');
      const marksInput = document.getElementById('studentMarks');

      const name = nameInput.value.trim();
      
       const marks = parseFloat(marksInput.value.trim());

      if (name === '' || isNaN(marks)) {
        alert("Please enter a valid name and marks.");
        return;
      }

      const student = { name, marks };
      students.push(student);
      updateTable();
      clearInputs();
    }

    function deleteStudent(index) {
      students.splice(index, 1);
      updateTable();
    }

    function updateTable() {
    
      tableBody.innerHTML = '';

      let totalMarks = 0;

      students.forEach((student, index) => {
        const row = document.createElement('tr');

        if (student.marks < 40) {
          row.classList.add('low-score');
        }

        const nameCell = document.createElement('td');
        nameCell.textContent = student.name;

        const marksCell = document.createElement('td');
        marksCell.textContent = student.marks;

        const actionCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = () => deleteStudent(index);
        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(marksCell);
        row.appendChild(actionCell);

        tableBody.appendChild(row);

        totalMarks += student.marks;
      });

      const average = students.length ? (totalMarks / students.length).toFixed(2) : 0;
      averageDisplay.textContent = `Average Marks: ${average}`;
    }

    function clearInputs() {
      document.getElementById('studentName').value = '';
      document.getElementById('studentMarks').value = '';
    }